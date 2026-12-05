// All site content. Text is a [English, German] pair; plain strings are the same in both.
export type Text = string | [string, string];
export type Lang = 'en' | 'de';
export const tr = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang === 'de' ? 1 : 0]);

const GH = 'https://github.com/Suleman96/';

export const links = {
  email: 'm.suleman.me96@gmail.com',
  github: 'https://github.com/Suleman96',
  linkedin: 'https://www.linkedin.com/in/suleman96/',
};

export const roles: Text[] = [
  ['AI Automation & Integration Engineer', 'Ingenieur für KI-Automatisierung & Integration'],
  ['Full-Stack Developer', 'Full-Stack-Entwickler'],
  ['Computer Vision & Edge AI Engineer', 'Ingenieur für Computer Vision & Edge AI'],
  ['Mechanical Engineer & 3D Product Designer', 'Maschinenbauingenieur & 3D-Produktdesigner'],
];

export const now: { label: Text; text: Text; to?: string }[] = [
  { label: ['Working at', 'Arbeite bei'], text: ['BMMC, AI automation & integration', 'BMMC, KI-Automatisierung & Integration'] },
  { label: ['Building', 'Baue gerade'], text: ['New website for SV Tasmania Berlin (not live yet)', 'Neue Website für SV Tasmania Berlin (noch nicht live)'], to: 'tasmania' },
  { label: ['Learning', 'Lerne'], text: ['Agentic systems and system integration', 'Agentensysteme und Systemintegration'] },
];

export interface Metric { from?: number; to: number; prefix?: Text; suffix?: Text; decimals?: number; label: Text; where: string; project?: string }

export const metrics: Metric[] = [
  { to: 3, prefix: ['2–3 days → ', '2–3 Tage → '], suffix: ' min', label: ['Monthly payroll upload', 'Monatlicher Lohnabrechnungs-Upload'], where: 'ASN Concepts', project: 'hr' },
  { from: 40, to: 5, prefix: '40 → ', suffix: ' min', label: ['Onboarding time per employee record (87.5% less)', 'Onboarding-Zeit pro Mitarbeiterdatensatz (87,5 % weniger)'], where: 'ASN Concepts', project: 'hr' },
  { to: 90, suffix: '%+', label: ['Faster first response with a website chatbot', 'Schnellere Erstantwort durch Website-Chatbot'], where: 'Diplotech', project: 'chatbot' },
  { to: 99.9, decimals: 1, suffix: '%', label: ['Chatbot uptime on AWS EC2', 'Chatbot-Verfügbarkeit auf AWS EC2'], where: 'Diplotech', project: 'chatbot' },
  { to: 52, suffix: '%', label: ['Lower inference latency (2.25x faster) on a Jetson Nano', 'Geringere Inferenzlatenz (2,25-fach schneller) auf Jetson Nano'], where: 'TH Deggendorf', project: 'edge' },
  { from: 70, to: 40, prefix: '≈70 → ', suffix: ' dB', label: ['Solar inverter noise with my damper design', 'Wechselrichter-Lärm mit meinem Dämpfer'], where: 'Digital Pakistan Lab', project: 'damper' },
  { to: 200, prefix: ['about ', 'ca. '], label: ['Damper units delivered in one batch', 'Dämpfer in einer Charge geliefert'], where: 'Digital Pakistan Lab', project: 'damper' },
  { from: 5, to: 31, prefix: '5 → ', label: ['Real vendors after my data pipeline, 87% with contacts', 'Echte Anbieter nach meiner Datenpipeline, 87 % mit Kontakt'], where: 'ZahnKumpan', project: 'portal' },
];

export type Category = 'automation' | 'ai' | 'vision' | 'web' | 'engineering';
export type Status = 'live' | 'progress' | 'proto' | 'done';

export const categories: { id: Category | 'all'; name: Text }[] = [
  { id: 'all', name: ['All', 'Alle'] },
  { id: 'automation', name: ['Automation', 'Automatisierung'] },
  { id: 'ai', name: ['AI & search', 'KI & Suche'] },
  { id: 'web', name: ['Web & design', 'Web & Design'] },
  { id: 'vision', name: ['Vision & robotics', 'Vision & Robotik'] },
  { id: 'engineering', name: ['Mechanical', 'Maschinenbau'] },
];

export interface Project {
  id: string; icon: string; featured?: boolean; cats: Category[]; year: string;
  status: Status; statusText: Text; title: Text; tagline: Text; role: Text;
  problem: Text; built: Text[]; results?: Text[]; next?: Text[];
  tags: string[]; links?: { label: Text; url: string }[]; note?: Text;
  /** Optional illustration drawn on the case study page. */
  visual?: 'proq';
}

export const projects: Project[] = [
  {
    id: 'hr', icon: '⚙', featured: true, cats: ['automation', 'ai', 'web'], year: '2026',
    status: 'live', statusText: ['In production', 'Im Produktivbetrieb'],
    title: ['HR document & payroll automation', 'HR-Dokumenten- und Lohnautomatisierung'],
    tagline: ['Turns passports, contracts and forms into checked HR records, and cuts the monthly payroll upload from days to minutes.', 'Macht aus Ausweisen, Verträgen und Formularen geprüfte HR-Datensätze und verkürzt den Lohn-Upload von Tagen auf Minuten.'],
    role: ['Sole engineer at ASN Concepts', 'Alleiniger Entwickler bei ASN Concepts'],
    problem: ['HR staff typed employee data from scans by hand, and uploaded payroll documents one employee at a time. It was slow, and every typo reached payroll.', 'Das HR-Team tippte Mitarbeiterdaten von Scans ab und lud Lohndokumente einzeln hoch. Das war langsam, und jeder Tippfehler landete in der Abrechnung.'],
    built: [
      ['Four ways in: document upload, pasted text, manual entry and email intake through n8n. Photos, scans, PDFs and Word files are accepted', 'Vier Eingänge: Dokument-Upload, eingefügter Text, manuelle Eingabe und E-Mail-Eingang über n8n. Fotos, Scans, PDFs und Word-Dateien werden akzeptiert'],
      ['OCR with local engines (RapidOCR and Tesseract, scored against each other) or Mistral OCR in the cloud', 'OCR mit lokalen Engines (RapidOCR und Tesseract, gegeneinander bewertet) oder Mistral OCR in der Cloud'],
      ['Extraction of about 30 fields with a language model chosen per task (Mistral, OpenAI, Anthropic or local Ollama), each field with a confidence level', 'Extraktion von rund 30 Feldern mit einem pro Aufgabe gewählten Sprachmodell (Mistral, OpenAI, Anthropic oder lokal mit Ollama), jedes Feld mit Konfidenz'],
      ['Rule checks for IBAN, BIC, tax ID and social security numbers. Invalid values are held back and flagged for HR, never dropped silently', 'Regelprüfung für IBAN, BIC, Steuer-ID und Sozialversicherungsnummer. Ungültige Werte werden zurückgehalten und für HR markiert, nie stillschweigend verworfen'],
      ['Contract generation from city-specific templates for Berlin, the Cologne area and Vienna', 'Vertragserstellung aus stadtspezifischen Vorlagen für Berlin, die Region Köln und Wien'],
      ['Employee records created in Ordio through its API, plus payroll batch transfers with discrepancy checks and a human approval gate', 'Mitarbeiter werden per API in Ordio angelegt, dazu Lohn-Batch-Übertragungen mit Abweichungsprüfung und manueller Freigabe'],
      ['A Document Center for company letters, certificates and official forms, with previews and signature or stamp artwork on PDFs', 'Ein Dokumentencenter für Firmenschreiben, Zeugnisse und amtliche Formulare, mit Vorschau sowie Unterschrift oder Stempel auf PDFs'],
      ['Personal sign-in, role permissions and an audit history, plus a read-only HR assistant', 'Persönliche Anmeldung, Rollenrechte und Änderungshistorie, dazu ein HR-Assistent mit reinem Lesezugriff'],
      ['Runs as a Windows service on the office server behind HTTPS, with a background worker and a checked deployment workflow', 'Läuft als Windows-Dienst auf dem Büroserver hinter HTTPS, mit Hintergrund-Worker und geprüftem Deployment-Ablauf'],
    ],
    results: [['Onboarding: 40 → about 5 minutes per employee record', 'Onboarding: 40 → ca. 5 Minuten pro Datensatz'], ['Monthly payroll upload: 2–3 working days → about 3 minutes', 'Monatlicher Lohn-Upload: 2–3 Arbeitstage → ca. 3 Minuten'], ['In production since 2026; the office team signs in with personal accounts', 'Seit 2026 im Einsatz; das Büroteam meldet sich mit persönlichen Konten an']],
    tags: ['Python', 'FastAPI', 'Vue 3', 'TypeScript', 'SQLite', 'RapidOCR', 'Tesseract', 'Mistral', 'Ollama', 'n8n', 'Ordio API'],
    note: ['The code and data belong to the employer and are not published.', 'Code und Daten gehören dem Arbeitgeber und werden nicht veröffentlicht.'],
  },
  {
    id: 'tasmania', icon: '⚽', featured: true, cats: ['web'], year: '2026',
    status: 'progress', statusText: ['In progress, not live yet', 'In Arbeit, noch nicht live'],
    title: ['SV Tasmania Berlin: new club website', 'SV Tasmania Berlin: neue Vereinswebsite'],
    tagline: ['A new website I am building for a football club in Berlin-Neukölln, with a fan shop, ticketing and a club mascot.', 'Eine neue Website, die ich für einen Fußballverein in Berlin-Neukölln baue, mit Fanshop, Ticketing und Maskottchen.'],
    role: ['Developer and designer, through ASN Concepts', 'Entwickler und Designer, über ASN Concepts'],
    problem: ['The club needs a modern website where fans can follow the team, buy merchandise and get tickets in one place.', 'Der Verein braucht eine moderne Website, auf der Fans dem Team folgen, Fanartikel kaufen und Tickets bekommen können.'],
    built: [
      ['Rebuilt the WordPress website: structure, design and content', 'WordPress-Website neu aufgebaut: Struktur, Design und Inhalte'],
      ['Added an online fan shop', 'Online-Fanshop ergänzt'],
      ['Added a ticketing system and connected it to the site', 'Ticketsystem ergänzt und mit der Website verbunden'],
      ['Designed the club mascot and supporting graphics', 'Vereinsmaskottchen und Grafiken gestaltet'],
      ['Updated PHP for security and compatibility', 'PHP für Sicherheit und Kompatibilität aktualisiert'],
    ],
    next: [['Set up a staging environment with the club\'s hosting provider', 'Staging-Umgebung beim Hoster des Vereins einrichten'], ['Migrate the database to MariaDB 10.11', 'Datenbank auf MariaDB 10.11 migrieren'], ['Final security checks, then go live', 'Abschließende Sicherheitsprüfung, dann Livegang']],
    tags: ['WordPress', 'PHP', 'MariaDB', 'Graphic design'],
    note: ['The club\'s public website is still the old version. The new one runs locally until it moves to the club\'s hosting.', 'Die öffentliche Website des Vereins ist noch die alte Version. Die neue läuft lokal, bis sie zum Hoster des Vereins umzieht.'],
  },
  {
    id: 'edge', icon: '◎', featured: true, cats: ['vision', 'ai'], year: '2024',
    status: 'done', statusText: ["Master's thesis, grade 1.3", 'Masterarbeit, Note 1,3'],
    title: ['Real-time obstacle detection on the edge', 'Echtzeit-Hinderniserkennung am Edge'],
    tagline: ['Detecting obstacles with a single camera on a small embedded computer, fast enough for an autonomous mower.', 'Hinderniserkennung mit einer Kamera auf einem kleinen Embedded-Rechner, schnell genug für einen autonomen Mäher.'],
    role: ['Author, TH Deggendorf', 'Autor, TH Deggendorf'],
    problem: ['Depth sensors are expensive. Can one camera and a Jetson Nano see obstacles quickly and reliably enough?', 'Tiefensensoren sind teuer. Erkennen eine Kamera und ein Jetson Nano Hindernisse schnell und zuverlässig genug?'],
    built: [
      ['Started in Project HAUSL: compared ORB, SIFT and YOLOv8, calibrated the camera and ran detection as a ROS package on the robot', 'Begonnen im Projekt HAUSL: ORB, SIFT und YOLOv8 verglichen, Kamera kalibriert und Erkennung als ROS-Paket auf dem Roboter betrieben'],
      ['Compared two approaches: appearance-based (YOLOv8, Detectron2, FastSAM) and depth-based (MiDaS 3.1, Depth Anything)', 'Zwei Ansätze verglichen: erscheinungsbasiert (YOLOv8, Detectron2, FastSAM) und tiefenbasiert (MiDaS 3.1, Depth Anything)'],
      ['Selected YOLOv8 for detection and Depth Anything for relative depth', 'YOLOv8 für die Erkennung und Depth Anything für relative Tiefe ausgewählt'],
      ['Collected and annotated custom outdoor datasets', 'Eigene Außendatensätze gesammelt und annotiert'],
      ['Trained on a laptop GPU (RTX 3060) and tested in real time on a Jetson Nano 4GB', 'Auf einer Laptop-GPU (RTX 3060) trainiert und in Echtzeit auf einem Jetson Nano 4GB getestet'],
      ['Pruned and quantised the models with TensorRT (FP32 → FP16/INT8)', 'Modelle mit TensorRT beschnitten und quantisiert (FP32 → FP16/INT8)'],
    ],
    results: [['52% lower inference latency, 2.25x faster in the thesis benchmark', '52 % geringere Inferenzlatenz, 2,25-fach schneller im Benchmark'], ['Thesis grade 1.3', 'Note der Arbeit 1,3']],
    tags: ['PyTorch', 'TensorRT', 'ONNX', 'YOLOv8', 'Depth Anything', 'ROS', 'Jetson Nano'],
    links: [{ label: ['Research code', 'Forschungscode'], url: GH + 'Dynamic-Environment-Perception' }],
  },
  {
    id: 'portal', icon: '⬡', cats: ['web', 'automation'], year: '2026',
    status: 'done', statusText: ['Team project', 'Teamprojekt'],
    title: ['ZahnKumpan: B2B portal for dental practices', 'ZahnKumpan: B2B-Portal für Zahnarztpraxen'],
    tagline: ['Web platform, data pipelines and AI tools for a digital service and marketing platform for dental practices.', 'Webplattform, Datenpipelines und KI-Werkzeuge für eine digitale Service- und Marketingplattform für Zahnarztpraxen.'],
    role: ['Full-stack developer (web & data) in a team of two, Kumpan GmbH', 'Full-Stack-Entwickler (Web & Daten) im Zweierteam, Kumpan GmbH'],
    problem: ['Content was hardcoded, so every change needed a developer, and the vendor directory held only seed data.', 'Inhalte waren fest im Code, jede Änderung brauchte einen Entwickler, und das Anbieterverzeichnis enthielt nur Testdaten.'],
    built: [
      ['Headless CMS with 8 Sanity schemas and one typed data-access module', 'Headless-CMS mit 8 Sanity-Schemas und einem typisierten Datenzugriffsmodul'],
      ['Moved 6 route groups to editor-managed content', '6 Routengruppen auf redaktionell gepflegte Inhalte umgestellt'],
      ['Two-pass vendor import with source tracking, duplicate checks and cost limits', 'Zweistufiger Anbieter-Import mit Quellenangabe, Dublettenprüfung und Kostenlimits'],
      ['Database policies and a secure server function for moderated reviews and rewards', 'Datenbankrichtlinien und eine sichere Serverfunktion für moderierte Bewertungen und Prämien'],
      ['An AI image studio using OpenAI, with version history, branding tools and cost controls', 'Ein KI-Bildstudio mit OpenAI, mit Versionsverlauf, Branding-Werkzeugen und Kostenkontrolle'],
      ['Scheduled background jobs and automated email notifications', 'Zeitgesteuerte Hintergrundjobs und automatische E-Mail-Benachrichtigungen'],
    ],
    results: [['5 seed records → 31 real vendors, 87% with contact details', '5 Testdatensätze → 31 echte Anbieter, 87 % mit Kontaktdaten'], ['Editors publish without a developer', 'Redaktion veröffentlicht ohne Entwickler']],
    tags: ['Next.js', 'React', 'TypeScript', 'Sanity', 'Supabase', 'PostgreSQL', 'OpenAI API', 'Vercel'],
  },
  {
    id: 'astek', icon: '⇄', cats: ['automation', 'ai'], year: '2025',
    status: 'done', statusText: ['Completed', 'Abgeschlossen'],
    title: ['Product data pipeline with LLMs', 'Produktdaten-Pipeline mit LLMs'],
    tagline: ['Takes in product data from an online shop and enriches it with cloud and local language models.', 'Übernimmt Produktdaten aus einem Onlineshop und reichert sie mit Cloud- und lokalen Sprachmodellen an.'],
    role: ['AI Automation Engineer, Astek Heimtextilien', 'AI Automation Engineer, Astek Heimtextilien'],
    problem: ['Product data had to be imported in batches and turned into consistent, enriched content without depending on a single AI vendor.', 'Produktdaten mussten im Batch importiert und zu einheitlichen, angereicherten Inhalten werden, ohne Abhängigkeit von einem einzigen KI-Anbieter.'],
    built: [
      ['FastAPI service that receives Shopify webhooks through the GraphQL Admin API', 'FastAPI-Dienst, der Shopify-Webhooks über die GraphQL Admin API empfängt'],
      ['Two language model paths: GPT-4 in the cloud and Ollama on-premise', 'Zwei Sprachmodell-Wege: GPT-4 in der Cloud und Ollama lokal'],
      ['Jinja2 prompt templates for consistent output', 'Jinja2-Prompt-Vorlagen für einheitliche Ergebnisse'],
      ['Architecture documents that the team adopted, worked out directly with the CEO', 'Architekturdokumente, die das Team übernahm, direkt mit dem Geschäftsführer abgestimmt'],
    ],
    results: [['No lock-in to one AI vendor', 'Keine Bindung an einen KI-Anbieter']],
    tags: ['Python', 'FastAPI', 'GraphQL', 'Shopify', 'GPT-4', 'Ollama', 'Jinja2', 'SQLModel'],
    note: ['The code belongs to the employer and is not published.', 'Der Code gehört dem Arbeitgeber und wird nicht veröffentlicht.'],
  },
  {
    id: 'chatbot', icon: '◌', cats: ['ai', 'web'], year: '2025',
    status: 'done', statusText: ['Completed', 'Abgeschlossen'],
    title: ['Website chatbot on AWS', 'Website-Chatbot auf AWS'],
    tagline: ['A chatbot on the company website that answers visitors\' first questions straight away.', 'Ein Chatbot auf der Firmenwebsite, der die ersten Fragen von Besuchern sofort beantwortet.'],
    role: ['AI Engineer intern, Diplotech Solutions', 'KI-Ingenieur im Praktikum, Diplotech Solutions'],
    problem: ['Website visitors had to wait for a person to answer simple first questions.', 'Website-Besucher mussten auf einen Menschen warten, um einfache erste Fragen zu klären.'],
    built: [['Chatbot built with Google Dialogflow ES, answering from company knowledge', 'Chatbot mit Google Dialogflow ES, der aus Firmenwissen antwortet'], ['Chat interface for the website in HTML and CSS', 'Chat-Oberfläche für die Website in HTML und CSS'], ['Deployed and operated on AWS EC2', 'Auf AWS EC2 deployt und betrieben']],
    results: [['First response time cut by over 90%', 'Erste Antwortzeit um über 90 % verkürzt'], ['99.9% uptime on AWS EC2', '99,9 % Verfügbarkeit auf AWS EC2']],
    tags: ['Dialogflow', 'RAG', 'AWS EC2', 'HTML/CSS'],
  },
  {
    id: 'books', icon: '❖', cats: ['ai', 'web'], year: '2025',
    status: 'done', statusText: ['Completed', 'Abgeschlossen'],
    title: ['Semantic book recommender', 'Semantische Buchempfehlung'],
    tagline: ['Finds books by meaning, not just keywords.', 'Findet Bücher nach Bedeutung statt nach Stichwörtern.'],
    role: ['Built during my internship at Diplotech', 'Entstanden im Praktikum bei Diplotech'],
    problem: ['Keyword search misses books that describe the same idea in different words.', 'Stichwortsuche übersieht Bücher, die dieselbe Idee anders beschreiben.'],
    built: [['Sentence embeddings for titles and descriptions', 'Satz-Embeddings für Titel und Beschreibungen'], ['A FAISS vector index for fast similarity search', 'FAISS-Vektorindex für schnelle Ähnlichkeitssuche'], ['Local catalogue combined with Google Books results', 'Lokaler Katalog kombiniert mit Google Books'], ['Gradio interface with filters', 'Gradio-Oberfläche mit Filtern']],
    tags: ['Python', 'sentence-transformers', 'FAISS', 'Gradio'],
    links: [{ label: ['View code', 'Code ansehen'], url: GH + 'Digitalized-Library-Management-System' }],
  },
  {
    id: 'proq', icon: '✦', cats: ['ai', 'automation'], year: '2026', visual: 'proq',
    status: 'proto', statusText: ['Hackathon prototype', 'Hackathon-Prototyp'],
    title: ['Befund: an audit agent for purchase price changes', 'Befund: ein Prüfagent für Preisänderungen im Einkauf'],
    tagline: ['Checks whether a supplier was allowed to raise a price after the order, using a knowledge graph of orders, contracts and emails.', 'Prüft, ob ein Lieferant einen Preis nach der Bestellung erhöhen durfte, mit einem Wissensgraphen aus Bestellungen, Verträgen und E-Mails.'],
    role: ['Team project (Proqurity). My part: audit logic, agent, web dashboard and reports', 'Teamprojekt (Proqurity). Mein Anteil: Prüflogik, Agent, Web-Dashboard und Berichte'],
    problem: ['Purchasing systems record that a price changed after the order, but not whether that was allowed. The answer sits in the contract and in the supplier\'s email, so auditors check every case by hand.', 'Einkaufssysteme speichern, dass sich ein Preis nach der Bestellung geändert hat, aber nicht, ob das zulässig war. Die Antwort steht im Vertrag und in der Mail des Lieferanten, also prüfen Prüfer jeden Fall von Hand.'],
    built: [
      ['Graph queries in Neo4j that walk from each order item to its supplier, contract clause and related emails', 'Graph-Abfragen in Neo4j, die von jeder Bestellposition zu Lieferant, Vertragsklausel und zugehörigen Mails führen'],
      ['Rule-based classification into four outcomes: documented, unexplained, suspected violation and not assessable. Dates, notice periods and amounts are calculated, never generated', 'Regelbasierte Einordnung in vier Ergebnisse: dokumentiert, ungeklärt, verstoßverdächtig und nicht bewertbar. Daten, Fristen und Beträge werden berechnet, nie generiert'],
      ['An agent (PydanticAI with OpenAI) that answers plain-English questions about an order through fixed graph tools and names the evidence it used', 'Ein Agent (PydanticAI mit OpenAI), der Fragen zu einer Bestellung über feste Graph-Werkzeuge beantwortet und seine Belege nennt'],
      ['One-page PDF audit reports: calculated facts at the top, and the only model-written text, a short explanation, below them', 'Einseitige PDF-Prüfberichte: berechnete Fakten oben, der einzige vom Modell geschriebene Text, eine kurze Erläuterung, darunter'],
      ['A web dashboard (FastAPI) to browse cases, open documents, ask questions and download reports', 'Ein Web-Dashboard (FastAPI) zum Durchsehen von Fällen, Öffnen von Dokumenten, Fragenstellen und Herunterladen von Berichten'],
      ['Embeddings for semantic search over the document corpus, and acceptance tests for classification, robustness and tools', 'Embeddings für semantische Suche im Dokumentenkorpus sowie Abnahmetests für Klassifikation, Robustheit und Werkzeuge'],
    ],
    results: [
      ['319 of 319 test cases classified correctly, against answers written down before the system was built', '319 von 319 Testfällen richtig eingeordnet, gegen vorab festgelegte Antworten'],
      ['79 documented, 44 unexplained and 34 suspected violations; 162 cases deliberately not judged because no contract exists', '79 dokumentiert, 44 ungeklärt und 34 verstoßverdächtig; 162 Fälle bewusst nicht bewertet, weil kein Vertrag existiert'],
      ['Showed why plain similarity search fails here: it ranked another supplier\'s price letter above the correct one', 'Gezeigt, warum reine Ähnlichkeitssuche hier scheitert: Sie bewertete das Preisschreiben eines anderen Lieferanten höher als das richtige'],
    ],
    tags: ['Neo4j', 'Cypher', 'GraphRAG', 'PydanticAI', 'OpenAI API', 'FastAPI', 'Python'],
    links: [{ label: ['Team repository', 'Team-Repository'], url: 'https://github.com/alexander-diab/proqurity' }],
    note: ['Built in August 2026 as a team for a Neo4j hackathon. The purchase records are the public BPI Challenge 2019 data set; the contracts and emails were generated for the test, so the result proves the method, not performance on real company documents.', 'Im August 2026 im Team für einen Neo4j-Hackathon gebaut. Die Bestelldaten sind der öffentliche Datensatz der BPI Challenge 2019; Verträge und Mails wurden für den Test erzeugt. Das Ergebnis belegt also die Methode, nicht die Leistung auf echten Firmendokumenten.'],
  },
  {
    id: 'anon', icon: '◐', cats: ['vision'], year: '2023',
    status: 'done', statusText: ['University case study', 'Hochschul-Fallstudie'],
    title: ['Video anonymisation', 'Video-Anonymisierung'],
    tagline: ['Blurs faces and objects in images, webcam feeds and video.', 'Verpixelt Gesichter und Objekte in Bildern, Webcam-Streams und Videos.'],
    role: ['Team case study, TH Deggendorf', 'Team-Fallstudie, TH Deggendorf'],
    problem: ['Public footage contains people who never agreed to be filmed.', 'Öffentliche Aufnahmen zeigen Menschen, die nie zugestimmt haben.'],
    built: [['Detection and tracking with YOLOv7 and MobileNet', 'Erkennung und Tracking mit YOLOv7 und MobileNet'], ['Custom training data prepared with Roboflow', 'Eigene Trainingsdaten mit Roboflow vorbereitet'], ['Blurring for images, webcam and video files', 'Verpixelung für Bilder, Webcam und Videodateien']],
    tags: ['YOLOv7', 'MobileNet', 'OpenCV', 'Roboflow'],
    links: [{ label: ['View code', 'Code ansehen'], url: GH + 'Case-Study-for-Intelligent-System' }],
  },
  {
    id: 'park', icon: '➤', cats: ['vision', 'engineering'], year: '2023',
    status: 'done', statusText: ['University project', 'Hochschulprojekt'],
    title: ['Autonomous parking with LiDAR', 'Autonomes Parken mit LiDAR'],
    tagline: ['A robot that maps its surroundings and plans its own way into a parking spot.', 'Ein Roboter, der seine Umgebung kartiert und selbst in eine Parklücke findet.'],
    role: ['University project, TH Deggendorf', 'Hochschulprojekt, TH Deggendorf'],
    problem: ['Parking needs reliable mapping and path planning in a tight space.', 'Einparken braucht zuverlässige Kartierung und Pfadplanung auf engem Raum.'],
    built: [['LiDAR-based mapping and wall following', 'LiDAR-Kartierung und Wandverfolgung'], ['A* route planning', 'A*-Routenplanung'], ['Full navigation pipeline in ROS2, packaged with Docker', 'Navigationspipeline in ROS2, verpackt mit Docker']],
    tags: ['ROS2', 'LiDAR', 'A*', 'Docker', 'Linux'],
  },
  {
    id: 'damper', icon: '≋', cats: ['engineering'], year: '2021',
    status: 'done', statusText: ['Delivered to a customer', 'An Kunden geliefert'],
    title: ['Acoustic damper and prototypes', 'Schalldämpfer und Prototypen'],
    tagline: ['From a customer requirement to a delivered batch of about 200 units.', 'Von der Kundenanforderung bis zur Lieferung von ca. 200 Stück.'],
    role: ['Research Assistant, Digital Pakistan Lab', 'Wissenschaftlicher Mitarbeiter, Digital Pakistan Lab'],
    problem: ['A solar inverter was too loud for the places it was installed.', 'Ein Solar-Wechselrichter war für seinen Einsatzort zu laut.'],
    built: [['Designed pyramid-shaped absorber cones', 'Pyramidenförmige Absorberkegel konstruiert'], ['Checked designs with ANSYS before building', 'Entwürfe vor dem Bau mit ANSYS geprüft'], ['Handled materials, fabricators and quality checks', 'Material, Fertiger und Qualitätsprüfung koordiniert'], ['Also worked on an underwater vehicle, an agricultural robot, a vibration tester and fibre winding', 'Außerdem: Unterwasserfahrzeug, Agrarroboter, Schwingprüfstand und Faserwickler']],
    results: [['Noise about 60–70 dB → about 40 dB', 'Lärm ca. 60–70 dB → ca. 40 dB'], ['About 200 units delivered in one batch', 'Ca. 200 Stück in einer Charge geliefert']],
    tags: ['SolidWorks', 'PTC Creo', 'ANSYS', '3D printing'],
  },
  {
    id: 'gtm', icon: '↗', cats: ['automation'], year: '2025',
    status: 'done', statusText: ['Personal build', 'Eigenprojekt'],
    title: ['B2B prospecting automation', 'B2B-Akquise-Automatisierung'],
    tagline: ['Finding, enriching and syncing leads to a CRM automatically.', 'Leads automatisch finden, anreichern und ins CRM übertragen.'],
    role: ['Solo build during mentored operator training', 'Einzelprojekt in einem betreuten Training'],
    problem: ['Manual prospecting and CRM entry take hours each week.', 'Manuelle Akquise und CRM-Pflege kosten jede Woche Stunden.'],
    built: [['Prospecting and enrichment with Clay and Apollo', 'Akquise und Anreicherung mit Clay und Apollo'], ['Outreach through Instantly', 'Ansprache über Instantly'], ['Sync into HubSpot CRM', 'Synchronisation mit HubSpot CRM']],
    tags: ['Clay', 'Apollo', 'Instantly', 'HubSpot'],
  },
  {
    id: 'mail', icon: '✉', cats: ['automation', 'ai'], year: '2025',
    status: 'done', statusText: ['Personal build', 'Eigenprojekt'],
    title: ['Email outreach automation', 'E-Mail-Outreach-Automatisierung'],
    tagline: ['A scheduled workflow that drafts personalised emails in batches.', 'Ein zeitgesteuerter Workflow, der personalisierte E-Mails im Batch entwirft.'],
    role: ['Personal build', 'Eigenprojekt'],
    problem: ['Writing many personal emails by hand does not scale.', 'Viele persönliche E-Mails von Hand zu schreiben skaliert nicht.'],
    built: [['n8n workflow on a schedule', 'Zeitgesteuerter n8n-Workflow'], ['Google OAuth for Gmail access', 'Google OAuth für den Gmail-Zugriff'], ['Language model APIs for drafting', 'Sprachmodell-APIs für die Entwürfe']],
    tags: ['n8n', 'Google Cloud', 'Gmail API', 'LLM APIs'],
  },
  {
    id: 'fit', icon: '♡', cats: ['ai'], year: '2022',
    status: 'proto', statusText: ['App prototype', 'App-Prototyp'],
    title: ['Fitness recommender', 'Fitness-Empfehlungs-App'],
    tagline: ['Recognises activities from movement data.', 'Erkennt Aktivitäten aus Bewegungsdaten.'],
    role: ['University project', 'Hochschulprojekt'],
    problem: ['Generic workout advice ignores what people actually do.', 'Allgemeine Trainingstipps ignorieren, was Menschen tatsächlich tun.'],
    built: [['Activity recognition with an LSTM model', 'Aktivitätserkennung mit einem LSTM-Modell'], ['Kivy app with a PostgreSQL backend', 'Kivy-App mit PostgreSQL-Backend']],
    tags: ['Python', 'Kivy', 'LSTM', 'PostgreSQL'],
    links: [{ label: ['View code', 'Code ansehen'], url: GH + 'Personal-Fitness-app-human-activity-recognition-prototype' }],
  },
  {
    id: 'flood', icon: '∿', cats: ['ai'], year: '2022',
    status: 'done', statusText: ['Hackathon', 'Hackathon'],
    title: ['Flood prediction, Passau', 'Hochwasservorhersage Passau'],
    tagline: ['Forecasting river levels from historical data.', 'Prognose von Pegelständen aus historischen Daten.'],
    role: ['Hackathon project', 'Hackathon-Projekt'],
    problem: ['Passau floods regularly, and early warnings need reliable forecasts.', 'Passau wird regelmäßig überflutet, Frühwarnungen brauchen verlässliche Prognosen.'],
    built: [['ARIMA and multilayer perceptron models', 'ARIMA- und MLP-Modelle'], ['Compared with RMSE on held-out data', 'Mit RMSE auf Testdaten verglichen']],
    tags: ['Python', 'ARIMA', 'MLP', 'pandas'],
  },
];

export const skills: { name: Text; icon: string; items: string[] }[] = [
  { name: ['Automation & integration', 'Automatisierung & Integration'], icon: '⚙', items: ['Python', 'FastAPI', 'REST APIs', 'GraphQL', 'n8n', 'OCR', 'APScheduler', 'Webhooks'] },
  { name: ['AI & retrieval', 'KI & Retrieval'], icon: '✦', items: ['LLM APIs', 'Claude API', 'Mistral', 'Ollama', 'RAG', 'FAISS', 'Pinecone', 'LangChain', 'HuggingFace', 'Google ADK', 'Vertex AI'] },
  { name: ['Web & data', 'Web & Daten'], icon: '⬡', items: ['TypeScript', 'React', 'Next.js', 'Vue 3', 'WordPress', 'PHP', 'PostgreSQL', 'MariaDB', 'SQLite', 'Supabase', 'Sanity'] },
  { name: ['Vision & edge', 'Vision & Edge'], icon: '◎', items: ['PyTorch', 'TensorFlow', 'OpenCV', 'YOLOv8', 'Detectron2', 'TensorRT', 'ONNX', 'Jetson Nano'] },
  { name: ['Operations', 'Betrieb'], icon: '▣', items: ['AWS EC2', 'Docker', 'Linux', 'GitLab CI/CD', 'PowerShell', 'Windows services', 'Git'] },
  { name: ['Engineering & design', 'Ingenieurwesen & Design'], icon: '≋', items: ['ROS / ROS2', 'LiDAR', 'SolidWorks', 'PTC Creo', 'ANSYS', 'AutoCAD', '3D product design', '3D printing', 'Graphic design'] },
];

export interface Job { date: Text; title: Text; org: string; place: string; text: Text; now?: boolean; projects?: string[]; link?: { label: Text; url: string } }

export const jobs: Job[] = [
  { now: true, date: ['Dec 2026 – now', 'Dez. 2026 – heute'], title: 'AI Automation & Integration Engineer', org: 'BMMC BerlinMed Medical Consulting', place: 'Kleinmachnow', text: ['Connecting applications, information and workflows across the company group, with AI-assisted document processing.', 'Verbindung von Anwendungen, Informationen und Abläufen in der Unternehmensgruppe, mit KI-gestützter Dokumentenverarbeitung.'] },
  { now: true, date: ['Mar 2026 – now', 'März 2026 – heute'], title: 'AI Automation Engineer', org: 'ASN Concepts', place: 'Berlin', text: ['Sole engineer of the HR document and payroll platform, now in production. Minijob since December 2026, including a new website for SV Tasmania Berlin (not live yet).', 'Alleiniger Entwickler der HR-Dokumenten- und Lohnplattform, heute im Produktivbetrieb. Seit Dezember 2026 Minijob, u. a. eine neue Website für SV Tasmania Berlin (noch nicht live).'], projects: ['hr', 'tasmania'] },
  { date: ['Jun – Oct 2026', 'Juni – Okt. 2026'], title: ['Full-Stack Developer (Web & Data)', 'Full-Stack-Entwickler (Web & Daten)'], org: 'Kumpan GmbH (ZahnKumpan)', place: 'Berlin (remote)', text: ['Web platform, data pipelines and AI tools for ZahnKumpan, a service and marketing platform for dental practices, in a team of two.', 'Webplattform, Datenpipelines und KI-Werkzeuge für ZahnKumpan, eine Service- und Marketingplattform für Zahnarztpraxen, im Zweierteam.'], projects: ['portal'] },
  { date: ['Apr 2025 – Feb 2026', 'Apr. 2025 – Feb. 2026'], title: 'AI Automation Engineer', org: 'Astek Heimtextilien', place: 'Fürth', text: ['Product data pipeline with cloud and on-premise language models and Shopify webhooks. Wrote the architecture documents the team adopted.', 'Produktdaten-Pipeline mit Cloud- und lokalen Sprachmodellen und Shopify-Webhooks. Architekturdokumente verfasst, die das Team übernahm.'], projects: ['astek'] },
  { date: ['Jan – Jul 2025', 'Jan. – Juli 2025'], title: ['AI Engineer (Intern)', 'KI-Ingenieur (Praktikum)'], org: 'Diplotech Solutions', place: 'Berlin', text: ['Website chatbot on AWS EC2 and a semantic book recommender. Best Intern of the Month, February 2025.', 'Website-Chatbot auf AWS EC2 und semantische Buchempfehlung. Praktikant des Monats, Februar 2025.'], projects: ['chatbot', 'books'] },
  { date: ['Dec 2023 – Oct 2024', 'Dez. 2023 – Okt. 2024'], title: ["Master's thesis research", 'Forschung zur Masterarbeit'], org: 'TH Deggendorf', place: 'Freyung', text: ['Monocular obstacle detection and TensorRT optimisation on a Jetson Nano. Grade 1.3.', 'Monokulare Hinderniserkennung und TensorRT-Optimierung auf Jetson Nano. Note 1,3.'], projects: ['edge'], link: { label: ['Research code', 'Forschungscode'], url: GH + 'Dynamic-Environment-Perception' } },
  { date: ['May – Nov 2023', 'Mai – Nov. 2023'], title: ['Student Research Assistant', 'Studentische Hilfskraft'], org: 'TH Deggendorf, Project HAUSL', place: 'Freyung', text: ['Obstacle detection for an autonomous lawn mower, integrated on the robot as a ROS package.', 'Hinderniserkennung für einen autonomen Rasenmäher, als ROS-Paket auf dem Roboter integriert.'], projects: ['edge'] },
  { date: ['Dec 2020 – Apr 2022', 'Dez. 2020 – Apr. 2022'], title: ['Research Assistant', 'Wissenschaftlicher Mitarbeiter'], org: 'Digital Pakistan Lab, NUST CEME', place: 'Rawalpindi', text: ['Mechanical and 3D product design across five research projects, from customer requirements, CAD and simulation to prototypes and delivery.', 'Mechanische und 3D-Produktentwicklung in fünf Forschungsprojekten, von Kundenanforderungen, CAD und Simulation bis zu Prototyp und Lieferung.'], projects: ['damper'] },
  { date: ['Nov 2019 – Mar 2020', 'Nov. 2019 – März 2020'], title: ['Mechanical Trainee Engineer', 'Trainee Maschinenbau'], org: 'Redco Textile Limited', place: 'Pakistan', text: ['Failure analysis, technical documentation, layout design and safety in the power plant sector.', 'Fehleranalyse, technische Dokumentation, Layoutplanung und Sicherheit im Kraftwerksbereich.'] },
];

export const education = [
  {
    degree: ['M.Eng. Artificial Intelligence for Smart Sensors & Actuators', 'M.Eng. Künstliche Intelligenz für intelligente Sensoren und Aktoren'] as Text,
    school: 'Technische Hochschule Deggendorf', place: ['Germany', 'Deutschland'] as Text, years: '2022 – 2025',
    grades: [{ label: ['Overall', 'Gesamt'] as Text, value: '1.7' }, { label: ['Thesis', 'Masterarbeit'] as Text, value: '1.3' }],
    lines: [['Thesis: Dynamic Environment Perception for Autonomous Systems', 'Masterarbeit: Dynamische Umgebungswahrnehmung für autonome Systeme'], ['Grade 1.0 in Autonomous Systems and Advanced Intelligent Systems', 'Note 1,0 in Autonomous Systems und Advanced Intelligent Systems'], ['Conferred 20 March 2025', 'Verliehen am 20. März 2025']] as Text[],
    project: 'edge',
  },
  {
    degree: ['B.Sc. Mechanical Engineering', 'B.Sc. Maschinenbau'] as Text,
    school: 'National University of Sciences and Technology (NUST)', place: 'Pakistan' as Text, years: '2015 – 2019',
    grades: [],
    lines: [['Focus: product design, structural analysis, C++', 'Schwerpunkt: Produktentwicklung, Strukturanalyse, C++'], ['Finalist, FICS Innovation Competition 2019', 'Finalist, FICS Innovation Competition 2019']] as Text[],
    project: undefined,
  },
];

export const certificates: { issuer: string; year?: string; items: string[] }[] = [
  { issuer: 'Anthropic', year: '2026', items: ['Introduction to Model Context Protocol', 'Claude Code in Action', 'Introduction to Subagents', 'Introduction to Claude Cowork', 'Claude 101', 'AI Fluency: Framework & Foundations'] },
  { issuer: 'Google', items: ['Google AI Essentials (5-course specialisation)', 'Google Prompting Essentials'] },
  { issuer: 'Neo4j', items: ['Neo4j Generative AI certification'] },
  { issuer: 'Udemy', items: ['AI Automation: Build LLM Apps & AI Agents with n8n & APIs', 'Python for Computer Vision with OpenCV and Deep Learning'] },
  { issuer: 'Microsoft', year: '2017–2018', items: ['Microsoft Office Specialist: Word Expert (Office 2016)', 'Microsoft Office Specialist: Word, Excel and PowerPoint (Office 2013)'] },
];

export const awards: { year: string; title: Text; text: Text }[] = [
  { year: '2026', title: 'Google Builder Day Berlin', text: ['Deployed a multi-agent system with Google ADK', 'Multi-Agenten-System mit Google ADK deployt'] },
  { year: '2025', title: ['Best Intern of the Month', 'Praktikant des Monats'], text: ['Diplotech Solutions, Berlin, February 2025', 'Diplotech Solutions, Berlin, Februar 2025'] },
  { year: '2019', title: 'FICS Innovation Competition', text: ['Finalist with Team ALTER, NUST', 'Finalist mit Team ALTER, NUST'] },
  { year: '2019', title: 'General Secretary, Media & Graphics', text: 'SAS, NUST' },
  { year: '2018', title: 'Director of Graphics', text: 'Youth Impact' },
];

export const languages: { name: Text; level: Text; value: number }[] = [
  { name: ['English', 'Englisch'], level: ['Fluent (C1/C2)', 'Fließend (C1/C2)'], value: 92 },
  { name: ['German', 'Deutsch'], level: ['Conversational (B1/B2), improving', 'Gesprächssicher (B1/B2), im Ausbau'], value: 60 },
  { name: 'Urdu', level: ['Native', 'Muttersprache'], value: 100 },
  { name: 'Punjabi', level: ['Native', 'Muttersprache'], value: 100 },
  { name: ['Arabic', 'Arabisch'], level: ['Basic', 'Grundkenntnisse'], value: 20 },
  { name: ['Japanese', 'Japanisch'], level: ['Basic', 'Grundkenntnisse'], value: 15 },
];

export const interests: Text[] = [['Hiking', 'Wandern'], ['Travelling', 'Reisen'], ['Reading', 'Lesen'], ['Watching movies', 'Filme schauen'], ['Graphic design', 'Grafikdesign']];
