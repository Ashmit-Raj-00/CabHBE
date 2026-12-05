// ─────────────────────────────────────────────────────────────────────────────
// AGENDA — the conference programme shown on /agenda.
//
// Copied from the organisers' "CABHBE_2026_Agenda_Corrected.pdf". The PDF itself
// is offered for download from public/downloads/cabhbe26-agenda.pdf: when the
// agenda changes, update this file AND replace that PDF.
//
// Each day is a list of slots in time order. A slot's `kind` only sets its
// colour/label on the page. Day 3's three parallel sessions live in `parallel`.
// ─────────────────────────────────────────────────────────────────────────────

export type AgendaKind =
  | "ceremony"
  | "plenary"
  | "keynote"
  | "session"
  | "paper"
  | "startup"
  | "break"
  | "event";

export type AgendaSlot = {
  time: string;
  kind: AgendaKind;
  /** Short label such as "Plenary Lecture – 1". */
  label?: string;
  title: string;
  /** Speaker / presenter, with their affiliation. */
  who?: string;
  /** Talk or presentation title (shown in quotes). */
  talk?: string;
  /** Extra lines: chair, sub-items, notes. */
  lines?: string[];
};

export type ParallelSession = {
  title: string;
  slots: AgendaSlot[];
};

export type AgendaDay = {
  id: string;
  day: string;
  date: string;
  theme: string;
  slots: AgendaSlot[];
  /** Sessions that run side by side (Day 3), inserted after `parallelAfter` slots. */
  parallel?: { time: string; title: string; sessions: ParallelSession[] };
  parallelAfter?: number;
};

export const agendaPdf = "/downloads/cabhbe26-agenda.pdf";
export const speakersPoster = "/downloads/cabhbe26-speakers-poster.jpg";

const paper = (time: string, n: number, who: string, talk: string): AgendaSlot => ({
  time,
  kind: "paper",
  label: `Paper Presentation – ${n}`,
  title: who,
  talk,
});

const startup = (time: string, n: string, name: string): AgendaSlot => ({
  time,
  kind: "startup",
  label: `Startup Presentation – ${n}`,
  title: name,
});

export const agenda: AgendaDay[] = [
  {
    id: "day-1",
    day: "Day 1",
    date: "Sunday, 6 December 2026",
    theme: "Arrival, tribal village visit & networking",
    slots: [
      {
        time: "09:30 AM – 10:45 AM",
        kind: "event",
        title: "Arrival of Guests and Delegates",
        lines: ["Welcome, registration and hospitality"],
      },
      { time: "01:00 PM – 02:00 PM", kind: "break", title: "Lunch" },
      {
        time: "02:00 PM – 04:30 PM",
        kind: "event",
        title: "Visit to Tribal Village",
        lines: ["Interaction of delegates with tribal communities on traditional knowledge"],
      },
      {
        time: "04:30 PM – 05:30 PM",
        kind: "event",
        title: "Pre-Conference Workshop",
        lines: ["Design Thinking Approach in Translational Research"],
      },
      {
        time: "05:30 PM – 07:30 PM",
        kind: "event",
        title: "Networking Evening",
        lines: ["Academia – industry interaction & networking meeting"],
      },
      { time: "07:30 PM onwards", kind: "break", title: "Dinner" },
    ],
  },
  {
    id: "day-2",
    day: "Day 2",
    date: "Monday, 7 December 2026",
    theme: "Inauguration, plenaries & technical sessions I–III",
    slots: [
      { time: "08:30 AM – 09:30 AM", kind: "event", title: "On-Spot Registration" },
      {
        time: "09:30 AM – 10:45 AM",
        kind: "ceremony",
        title: "Inauguration of the International Conference CABHBE-26",
        lines: [
          "Saraswati Vandana, National Anthem and National Song",
          "Welcome Address — Dr. Manoja Das, Convenor, CABHBE-26",
          "Address — Dr. Debashis Dutta, Managing Director, RR Animal Health Care",
          "Address — Dr. J. N. Verma, Founder & MD, Life Care Innovations Pvt. Ltd.",
          "Address — Dr. Sabyasachi Roy, MD & CEO, Ceramat Private Limited",
          "Address — Prof. Syamal Roy, INSA Senior Scientist, Kolkata",
          "Guest of Honour — Prof. Misri Gozan, Universitas Indonesia, Depok, Indonesia",
          "Guest of Eminence — Dr. Amit Dutta, Director, AICTE, New Delhi",
          "Address — Prof. Goutam Ghosh, Vice Chancellor, GIET University",
          "Presidential Address — Prof. Chandra Dhwaj Panda, Vice President, GIET University, Gunupur",
          "Chief Guest — Dr. Upendra Kumar Singh, Director General (SSS), DRDO, New Delhi",
          "Vote of Thanks — Dr. B. Rabi Prasad, Co-Convenor, CABHBE-26",
        ],
      },
      { time: "10:45 AM – 11:00 AM", kind: "break", title: "Tea Break & Startup Stall Visit" },
      {
        time: "11:00 AM – 11:30 AM",
        kind: "plenary",
        label: "Plenary Lecture – 1",
        title: "Prof. (Dr.) Syamal Roy",
        who: "INSA Senior Scientist, Kolkata",
        talk: "Infectious diseases as a vital canvas of art and literature",
      },
      {
        time: "11:30 AM – 12:00 PM",
        kind: "plenary",
        label: "Plenary Lecture – 2",
        title: "Prof. Misri Gozan",
        who: "Universitas Indonesia, Depok, Indonesia",
        talk: "Biomass Valorization and Biorefinery: Engineering Sustainable Pathways for Next-Generation Bioproducts",
      },
      {
        time: "12:00 PM – 12:30 PM",
        kind: "plenary",
        label: "Plenary Lecture – 3",
        title: "Prof. Goutam Ghosh",
        who: "Vice Chancellor, GIET University",
        talk: "Translational Vaccine Research: From Antigen Discovery to Clinical Development",
      },
      {
        time: "12:30 PM – 01:00 PM",
        kind: "plenary",
        label: "Plenary Lecture – 4",
        title: "Dr. Upendra Kumar Singh",
        who: "Director General (SSS), DRDO, New Delhi",
        talk: "Biotechnology and Biomedical Innovations for Soldier Support and Human Performance in Extreme Environments",
      },
      {
        time: "01:00 PM – 01:30 PM",
        kind: "session",
        label: "Technical Session – I",
        title: "Vaccines and Biotherapeutics",
        lines: ["Chair: Prof. (Dr.) Syamal Roy"],
      },
      {
        time: "01:00 PM – 01:15 PM",
        kind: "keynote",
        label: "Keynote Lecture – 1",
        title: "Prof. Priyankar Sen",
        who: "Vellore Institute of Technology",
        talk: "A benzothiazole dye grafted system for the screening of amyloids in peptide drugs and biologicals: A rapid quality check system",
      },
      paper(
        "01:15 PM – 01:30 PM",
        1,
        "Rimee Dutta, VIGNAN (Deemed to be University), Guntur, Andhra Pradesh",
        "Phytoextract-Based Antivirals in Animal Health: Scientific Evidence, Applications, Future Prospects and Emerging Opportunities",
      ),
      { time: "01:30 PM – 02:30 PM", kind: "break", title: "Lunch Break" },
      {
        time: "02:30 PM – 03:50 PM",
        kind: "session",
        label: "Technical Session – II",
        title: "Biomaterials and Bioprocess Engineering",
        lines: ["Chair: Prof. (Dr.) Misri Gozan"],
      },
      {
        time: "02:30 PM – 02:50 PM",
        kind: "keynote",
        label: "Keynote Lecture – 2",
        title: "Prof. (Dr.) Chowdhury Rafiqul Ahsan",
        who: "University of Dhaka, Bangladesh",
        talk: "The pneumococcal 74 kDa protective antigen: Can we incorporate it in the pneumococcal polysaccharide-protein conjugate vaccine",
      },
      {
        time: "02:50 PM – 03:10 PM",
        kind: "keynote",
        label: "Keynote Lecture – 3",
        title: "Prof. Amit Chattopadhyay",
        who: "NCI, Dublin, Ireland",
        talk: "Cardiovascular Healthcare: The AI Way",
      },
      {
        time: "03:10 PM – 03:30 PM",
        kind: "keynote",
        label: "Keynote Lecture – 4",
        title: "Prof. Nguyen Duc Hoang",
        who: "Vietnam National University Ho Chi Minh City, Vietnam",
        talk: "Potential of the Bacillus subtilis Vegetative Cell Surface Display System as a Mucosal Vaccine Delivery Platform",
      },
      {
        time: "03:30 PM – 03:50 PM",
        kind: "keynote",
        label: "Keynote Lecture – 5",
        title: "Dr. Sabyasachi Roy",
        who: "MD & CEO, Ceramat Private Limited",
        talk: "Advanced Calcium Phosphate Bioceramics for Next-Generation Healthcare: Material Design, Synthesis, Processing, and Additive Manufacturing of Hydroxyapatite, β-TCP, and Bioactive Glass",
      },
      paper(
        "03:50 PM – 04:05 PM",
        2,
        "Syamsul Bakhri, Universitas Muslim Indonesia",
        "Mechanistic Analysis from Formulation to Multifunctional Performance in Peanut Shell/Polypropylene Biocomposites: A Basis for Developing Nonstructural Interior Building Panels",
      ),
      {
        time: "04:00 PM – 06:00 PM",
        kind: "event",
        title: "Poster Presentations",
      },
      {
        time: "04:05 PM – 06:05 PM",
        kind: "session",
        label: "Technical Session – III",
        title: "Sustainable Bioeconomy & Bio-entrepreneurship",
        lines: ["Chair: Dr. J. N. Verma", "Co-Chair: Dr. Nivedita Jena"],
      },
      {
        time: "04:05 PM – 04:25 PM",
        kind: "keynote",
        label: "Keynote Lecture – 6",
        title: "Dr. Nivedita Jena",
        who: "COO, ILS Bioincubator",
        talk: "From Waste to Wealth: Building Sustainable Biotechnology Business",
      },
      {
        time: "04:25 PM – 04:45 PM",
        kind: "keynote",
        label: "Keynote Lecture – 7",
        title: "Dr. J. N. Verma",
        who: "Founder & MD, Life Care Innovations Pvt. Ltd.",
        talk: "Entrepreneurship in Biotechnology: Challenges, Opportunities and the Road Ahead",
      },
      {
        time: "04:45 PM – 04:55 PM",
        kind: "keynote",
        label: "Keynote Lecture – 8",
        title: "Dr. Mamoni Dash",
        who: "Scientist, ILS Bhubaneswar",
        talk: "Translating Science from Lab to Market",
      },
      startup("04:55 PM – 05:05 PM", "I", "BioPioneer Pvt. Ltd."),
      startup("05:05 PM – 05:15 PM", "II", "Sichern Techno Health Pvt. Ltd. (Alphaion)"),
      startup("05:15 PM – 05:25 PM", "III", "Polyorbit Pvt. Ltd."),
      startup("05:25 PM – 05:35 PM", "IV", "RNA Biotech Pvt. Ltd."),
      startup("05:35 PM – 05:45 PM", "V", "EarlyScreenDx Pvt. Ltd."),
      startup("05:45 PM – 05:55 PM", "VI", "Kassvita Private Limited"),
      startup("05:55 PM – 06:05 PM", "VII", "UBC Therapeutics Pvt. Ltd."),
      { time: "06:05 PM – 06:30 PM", kind: "break", title: "Tea Break & Networking" },
      { time: "06:30 PM – 07:30 PM", kind: "event", title: "Cultural Programme" },
      { time: "07:30 PM onwards", kind: "break", title: "Gala Dinner" },
    ],
  },
  {
    id: "day-3",
    day: "Day 3",
    date: "Tuesday, 8 December 2026",
    theme: "Plenaries, parallel paper sessions & valedictory",
    parallelAfter: 5,
    slots: [
      {
        time: "09:30 AM – 10:00 AM",
        kind: "plenary",
        label: "Plenary Lecture – 5",
        title: "Dr. Amit Dutta (Guest of Eminence)",
        who: "Director, AICTE, New Delhi",
        talk: "Rewriting the Code of Life: How Disruptive AI is Transforming Biological Sciences",
      },
      {
        time: "10:00 AM – 10:30 AM",
        kind: "plenary",
        label: "Plenary Lecture – 6",
        title: "Prof. (Dr.) A. B. Das",
        who: "Principal, Trident Academy of Technology, Bhubaneswar",
        talk: "Plant Genomics and Molecular Cytogenetics for Crop Improvement and Sustainable Agriculture",
      },
      {
        time: "10:30 AM – 04:00 PM",
        kind: "session",
        label: "Technical Session – IV",
        title: "Sustainable Agriculture, Agri-Bioeconomy and Allied Science",
        lines: ["Chair: Prof. (Dr.) A. B. Das", "Co-Chair: Dr. Rinny Swain"],
      },
      {
        time: "10:30 AM – 10:50 AM",
        kind: "keynote",
        label: "Keynote Lecture – 9",
        title: "Dr. Debashis Dutta",
        who: "Managing Director, RR Animal Health Care",
        talk: "Poultry Entrepreneurship: Unlocking Opportunities for Wealth Creation and Service to Humanity through Affordable, Quality Protein",
      },
      {
        time: "10:50 AM – 11:00 AM",
        kind: "keynote",
        label: "Special Address",
        title: "Dr. Chhaya Chauhan",
        who: "Chief Manager & In-charge – Incubation, BIRAC, Government of India",
        talk: "Fostering Biotechnology Innovation and Entrepreneurship through BIRAC",
      },
      {
        time: "04:00 PM – 05:30 PM",
        kind: "ceremony",
        title: "Valedictory Function of CABHBE-26",
        lines: [
          "Closing remarks — Prof. Goutam Ghosh, Vice Chancellor & Conference Chair, CABHBE-26",
          "Distribution of participant certificates",
        ],
      },
    ],
    parallel: {
      time: "11:00 AM – 04:00 PM",
      title: "Three parallel paper sessions",
      sessions: [
        {
          title: "Session 1",
          slots: [
            {
              time: "11:00 AM – 11:15 AM",
              kind: "keynote",
              label: "Science Author Guidance Session",
              title: "Ms. Megha Bisht, Springer Nature",
              talk: "Publishing in Cureus: A Practical Guide to Scientific Writing, Manuscript Preparation, and Article Submission",
              lines: ["Special focus on the Cureus Journal of Agriculture and Food Science"],
            },
            paper("11:15 AM – 11:30 AM", 3, "Dr. Santosh Kumar Sethi, Gangadhar Meher University", "Role of different Seaweed-Derived liquid extracts and bioactive compounds in regulating plant growth and adaptive responses to environmental stresses"),
            paper("11:30 AM – 11:45 AM", 4, "Mr. Tapas Ranjan Samala, GIET University", "6-O-Acetyldaidzen and Frangulin B from Halodule uninervis as Novel α-Amylase Inhibitors: A Molecular Dynamics Perspective"),
            paper("11:45 AM – 12:00 PM", 5, "Dr. Ranjan Padhy, Sri Krushna Chandra Gajapati Autonomous College", "Exploring Potentials of Bioactive Compounds in Methanolic Rhizome Extracts of Drynaria quercifolia with reference to ethnomedicinal claims from South Odisha"),
            paper("12:00 PM – 12:15 PM", 6, "Ms. Arati Pradhan, GIET University", "Impact of hydroponic maize fodder as a dietary supplement on milk yield of lactating buffaloes during winter in rural dairy systems"),
            paper("12:15 PM – 12:30 PM", 7, "Mr. Malaya Ranjan Pradhan, GIET University", "Isolation, Screening and Characterization of Indigenous Naphthalene-Degrading Bacteria from Industrially Affected Soils of Angul District, Odisha"),
            paper("12:30 PM – 12:45 PM", 8, "Ms. Nibedita Nayak, GIET University", "Assessment of Chlorpyrifos-Induced structural changes in Vigna mungo (L.) Hepper and their implications for food safety"),
            paper("12:45 PM – 01:00 PM", 9, "Mr. Ranjan Kumar Pradhan, GIET University", "Assessing the effects of mercury stress on the growth, anatomical deviations, and production in Vigna radiata (L.)"),
            paper("01:00 PM – 01:15 PM", 10, "Mr. Jeeban Kumar Nanda, GIET University", "Association Between Blood Lead Levels and Intelligence Quotient Among School-Aged Children Near an Abandoned Lead Mine in Sundargarh, Odisha, India"),
            paper("01:15 PM – 01:30 PM", 11, "Ms. Padmabati Nayak, GIET University", "Assessment of Antimicrobial Resistance in Freshwater Aquatic Ecosystem of Ganjam, and Public Health Implications"),
            { time: "01:30 PM – 02:30 PM", kind: "break", title: "Lunch Break" },
            paper("02:30 PM – 02:45 PM", 12, "Mr. Kamalendu Patra, GIET University", "Comparative Efficacy of Terminalia arjuna Bark Extract and Synthetic Pesticides Against Major Fungal Pathogens of Tomato and Potato (Solanaceae) Under In Vitro and In Vivo Conditions"),
            paper("02:45 PM – 03:00 PM", 13, "Ms. Arpita Panda, GIET University", "HPLC Analysis and in-vitro Anti-inflammatory Evaluation of Methanolic Root Extract of Phyllanthus acidus (L.) Skeels."),
            paper("03:00 PM – 03:15 PM", 14, "Mr. Prabhudatta Hota, GIET University", "Study of Association of Covid-19 disease with ABO Blood group System among different Tribal Populations of Nabarangpur District (Odisha)."),
            paper("03:15 PM – 03:30 PM", 15, "Mr. Debakanta Sahoo, GIET University", "Behavioural Responses of Buzz and Non-Buzz Pollinating Bees to Sub-lethal Pesticide Exposure: Comparative Assessment of Functional Impairment in Amegilla spp., Apis mellifera, and Xylocopa spp."),
            paper("03:30 PM – 03:45 PM", 16, "Mr. Rajendra Mohanta, GIET University", "Floristic diversity of some ethnomedicinal plant species of Mayurbhanj district, Odisha, India."),
            { time: "03:45 PM – 04:00 PM", kind: "event", title: "Session Wrap-up" },
          ],
        },
        {
          title: "Session 2",
          slots: [
            paper("11:00 AM – 11:15 AM", 17, "Ms. Suchitra Ajjarapu, GIET University", "Network Architecture of SLC7A11-Associated Transcriptional Programs in Ovarian Cancer"),
            paper("11:15 AM – 11:30 AM", 18, "Ms. Barsha Acharya, Gangadhar Meher University, Sambalpur", "Tolerance and functional evaluation of PGPRs with exposure to different agrochemicals used in various agroecosystems in Western Odisha"),
            paper("11:30 AM – 11:45 AM", 19, "Mr. Bhanupratap Narendra Singh Burma, GIET University", "Modern conservation approaches for conservation of fish diversity in Chilika Lake: A step forward for sustainable fish production for sustainable livelihood"),
            paper("11:45 AM – 12:00 PM", 20, "Mr. Pabitra Mohan Sahu, GIET University", "Ethnobotanical Diversity and Traditional Plant-Based Knowledge among Indigenous Communities of Gajapati District, Odisha, India"),
            paper("12:00 PM – 12:15 PM", 21, "Mr. Ashok Kumar Bhoi, GIET University", "Assessment of Water Quality in Major Rivers of Southern Odisha Using Physicochemical and Biological Parameters"),
            paper("12:15 PM – 12:30 PM", 22, "Ms. Archana Sahu, GIET University", "Sustainable Graphene Aerogel-Based Adsorbents for Rapid and efficient Removal of Industrial Dye Pollutants from Wastewater"),
            paper("12:30 PM – 12:45 PM", 23, "Mr. Rajdeep Deb, Midnapore College", "Isolation and Characterization of Rhizospheric Fungi of Potato (Solanum tuberosum L.) Across Different Developmental Phases Under Field Conditions"),
            paper("12:45 PM – 01:00 PM", 24, "Mr. Smrutiranjan Mohanty, GIET University", "Comparative Development and Validation of Direct Low-UV and Pre-Column Derivatization RP-HPLC Methods for the Estimation of Guanidine Hydrochloride in Topical Cream Formulations"),
            paper("01:00 PM – 01:15 PM", 25, "Mr. Bibhuti Bhusan Mohapatra, GIET University", "Integrated Assessment of Lead Accumulation and Sublethal Toxicity in Channa punctatus (Bloch): Tissue Distribution, Exposure-Dependent Responses and Physiological Biomarkers"),
            paper("01:15 PM – 01:30 PM", 26, "Ms. Sarmistha Sahoo, GIET University", "Biochemical Responses of Banana Cultivars to Crown Rot: Implications for Sustainable Management"),
            { time: "01:30 PM – 02:30 PM", kind: "break", title: "Lunch Break" },
            paper("02:30 PM – 02:45 PM", 27, "Dr. Tushar Ghosh, GIET University", "Advances in Climate-resilient Landscaping for Environmental sustainability"),
            paper("02:45 PM – 03:00 PM", 28, "Dr. Kokkeragadda Raja Babu, GIET University", "FTIR - ATR analysis of methanolic leaf extracts of Melaleuca bracteata"),
            paper("03:00 PM – 03:15 PM", 29, "Dr. Shishir Rizal, GIET University", "Temporal Dynamics of Stemphylium Blight in Lentil: Role of Sowing Dates, Quantification of Yield Loss, and Predictive Modeling Using Weather Variables"),
            paper("03:15 PM – 03:30 PM", 30, "Dr. Moirangthem Monalisa Devi, GIET University", "Efficacy of eco-friendly insecticides against pod damage percentage of gram pod borer, Helicoverpa armigera, on pea"),
            paper("03:30 PM – 03:45 PM", 31, "Dr. Rinny Swain, GIET University", "Characterization and Evaluation of Indigenous Rice Landraces Conserved by Tribal Communities of Odisha for Sustainable Agriculture"),
            { time: "03:45 PM – 04:00 PM", kind: "event", title: "Session Wrap-up" },
          ],
        },
        {
          title: "Session 3",
          slots: [
            paper("11:00 AM – 11:15 AM", 32, "Dr. Manoja Das, GIET University", "Agro-Morphological and Molecular Assessment of Indigenous Finger Millet Eleusine coracana (L.) Germplasm from Koraput, Odisha, India"),
            paper("11:15 AM – 11:30 AM", 33, "Dr. B. Rabi Prasad, GIET University", "Evaluation of Spirulina platensis Extract and Phycocyanin as Natural Quorum-Sensing Inhibitors and Antibiotic Adjuvants Against Biofilm-Forming Bacteria"),
            paper("11:30 AM – 11:45 AM", 34, "Ms. Anjali Panigrahi, GIET University", "Nutritional substrate composition as a determinant of growth performance and waste bioconversion in Hermetia illucens"),
            paper("11:45 AM – 12:00 PM", 35, "Dr. Namita Panigrahy, GIET University", "Microplastics as Emerging Reservoirs of Microbial Communities and Antimicrobial Resistance in Aquatic and Terrestrial Environments"),
            paper("12:00 PM – 12:15 PM", 36, "Dr. Y. Aparna, GIET University", "Characterization of Glandularia pulchella (Sweet) Flower Extracts as a Natural Colorant"),
            paper("12:15 PM – 12:30 PM", 37, "Dr. Bhaswatimayee Mahakur, GIET University", "Molecular Characterization of Rhizobium rhizogenes-Mediated Genetic Transformation in Vitex negundo L."),
            paper("12:30 PM – 12:45 PM", 38, "Mr. Santhosh Kumar Jamithireddy, GIET University", "Correlation between chromosomal abnormalities and sperm DNA fragmentation in men with Subfertility: An Integrated Cytogenetic and Molecular Approach"),
            paper("12:45 PM – 01:00 PM", 39, "Ms. Bishnupriya Panda, GIET University", "In Vitro Production of Turmeric Microrhizomes"),
            paper("01:00 PM – 01:15 PM", 40, "Ms. Rinki Maharana, GIET University", "Comparative Assessment of Conventional and Green Extraction Technologies for Sustainable Protein Recovery from Tropical Indian Marine Macroalgae"),
            paper("01:15 PM – 01:30 PM", 41, "Dr. Sudipta Maity, GIET University", "Field Evaluation of PHB-Based Composite Seed Coating for Enhanced Growth and Performance of Arachis hypogaea"),
            { time: "01:30 PM – 02:30 PM", kind: "break", title: "Lunch Break" },
            paper("02:30 PM – 02:45 PM", 42, "Mr. Lalit Chowdhury, GIET University", "Isolation, identification and evaluation of the effective phyto-compounds for the management of groundnut beetles infesting stored Groundnut (Arachis hypogaea L.)"),
            paper("02:45 PM – 03:00 PM", 43, "Mrs. Paramita Patra, GIET University", "Comparative Evaluation of Solvent-Dependent Soxhlet Extraction of Asiaticoside from Centella asiatica (L.) Urb. and Withaferin A from Physalis minima L."),
            paper("03:00 PM – 03:15 PM", 44, "Mrs. Priyambada Pradhan, GIET University", "Exploring the Potential of Solena amplexicaulis as an Underutilized Vegetable for Sustainable Agriculture: Genetic Diversity, Characterization and Nutritional Profiling"),
            paper("03:15 PM – 03:30 PM", 45, "Dr. Ipsita Ratha, GIET University", "The Unseen War in Vegetable Fields: A Hand-Powered Mechanization Perspective"),
            { time: "03:30 PM – 03:45 PM", kind: "event", title: "Open Discussion & Session Summary" },
            { time: "03:45 PM – 04:00 PM", kind: "event", title: "Session Wrap-up" },
          ],
        },
      ],
    },
  },
];

// Organisers and partners, as on the speakers poster.
export const conferencePartners = [
  { role: "Sponsored by", name: "Department of Biotechnology, Govt. of India", logo: "/images/sponsors/dbt-logo.png" },
  { role: "Host Center", name: "E-YUVA Center, GIET University", logo: "/images/sponsors/eyuva-giet.png" },
  { role: "Host Institute", name: "GIET University, Gunupur", logo: "/images/sponsors/giet-university.png" },
  { role: "Supported by", name: "BIRAC", logo: "/images/startup/birac.png" },
  { role: "Publication Partner", name: "Cureus (Springer Nature)", logo: "/images/sponsors/cureus.png" },
];
