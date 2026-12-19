// Comprehensive verified structural historical datasets for Perspective Prism History of India (1947–2026)

export const OVERVIEW_CARDS = [
  {
    id: "years",
    label: "Years Since Independence",
    value: "79 Years (1947–2026)",
    detail: "Independence achieved on 15 August 1947; 2026 marks the ongoing 79th–80th year.",
    sourceName: "National Archives of India",
    sourceUrl: "https://nationalarchives.nic.in/",
    tone: "red",
  },
  {
    id: "states",
    label: "Current Number of States",
    value: "28 States",
    detail: "Updated under Parliament's statutory Reorganisation Acts through 2019.",
    sourceName: "India Code",
    sourceUrl: "https://www.indiacode.nic.in/",
    tone: "navy",
  },
  {
    id: "uts",
    label: "Current Union Territories",
    value: "8 Union Territories",
    detail: "Includes Ladakh and Jammu & Kashmir (2019) and merged Dadra & Nagar Haveli and Daman & Diu (2020).",
    sourceName: "India Code",
    sourceUrl: "https://www.indiacode.nic.in/",
    tone: "gold",
  },
  {
    id: "literacy",
    label: "Latest Completed Census Literacy",
    value: "74.04% (2011)",
    detail: "Census 2011 is the latest completed official national Census literacy count (Male 82.14%, Female 65.46%).",
    sourceName: "Census of India 2011",
    sourceUrl: "https://censusindia.gov.in/",
    tone: "green",
  },
  {
    id: "population",
    label: "Latest Completed Census Population",
    value: "~121.09 Cr (2011)",
    detail: "1,21,08,54,977 enumerated in Census 2011; later years are official estimates, not Census counts.",
    sourceName: "Census of India 2011",
    sourceUrl: "https://censusindia.gov.in/",
    tone: "navy",
  },
  {
    id: "economy",
    label: "Economic Output (Nominal GDP)",
    value: "$3.76T (2024)",
    detail: "World Bank current USD benchmark (vs $37.03B in 1960); GDP per capita reached $2,592 in 2024.",
    sourceName: "World Bank WDI",
    sourceUrl: "https://data.worldbank.org/country/india",
    tone: "red",
  },
];

export const HISTORICAL_ERAS = [
  {
    id: "1947-1950",
    range: "1947–1950",
    title: "Independence and Birth of the Republic",
    overview:
      "India transitioned from British colonial rule to a sovereign constitutional Republic amid the human tragedy of Partition, refugee rehabilitation, and the peaceful integration of over 560 princely states.",
    primeMinisters: ["Jawaharlal Nehru (1947–1964)"],
    politicalDevelopments:
      "The Constituent Assembly functioned simultaneously as India's provisional Parliament, framing democratic institutions and minority protections.",
    electionsAndChanges:
      "Interim and Cabinet administrations guided governance while electoral rolls were compiled for universal adult franchise—an unprecedented global experiment.",
    lawsAndAmendments:
      "Indian Independence Act (1947); Adoption of the Constitution on 26 November 1949; enforcement on 26 January 1950 establishing Fundamental Rights and the Supreme Court.",
    geographicalChanges:
      "Partition divided British India into India and Pakistan; Home Minister Sardar Patel & V. P. Menon negotiated accession of princely states, forming Part A, B, and C units.",
    economicDevelopments:
      "Partition disrupted jute, cotton, and rail corridors; Industrial Policy Resolution (1948) and the Planning Commission (March 1950) launched mixed-economy planning.",
    educationAndLiteracy:
      "Literacy stood near ~18.33% at the 1951 Census baseline; University Education Commission (Radhakrishnan Commission, 1948) mapped higher education expansion.",
    populationNote: "Preparing for the first independent Census of 1951 (36.11 crore enumerated).",
    healthcare:
      "Average life expectancy stood near 32 years; Bhore Committee blueprint shaped post-independence Primary Health Centres (PHCs).",
    defenceAndRelations:
      "1947–48 Kashmir operations following accession; India championed anti-colonialism and non-alignment internationally.",
    scienceAndTech:
      "Atomic Energy Commission established in August 1948 under Homi J. Bhabha; CSIR laboratory network expanded.",
    infrastructure:
      "Rehabilitation of partitioned railway lines, early multi-purpose river valley planning (Damodar Valley Corporation, 1948).",
    socialDevelopment:
      "Abolition of untouchability codified in Article 17; Hindu Code discussions initiated.",
    achievements: [
      "Enacted one of the world's most comprehensive democratic Constitutions with universal adult suffrage from day one.",
      "Integrated more than 560 princely states into a single constitutional Union.",
    ],
    challenges: [
      "Partition displacement of millions, communal violence, severe food-grain deficits, and very low baseline literacy.",
    ],
    imageKeys: ["ev-1951-election", "ev-constituent-assembly", "ev-republic-1950"],
    sourceIds: ["nai", "sansad", "indiacode"],
  },
  {
    id: "1950-1960",
    range: "1950–1960",
    title: "Building Democratic India",
    overview:
      "Independent India tested universal democracy in the 1951–52 General Election, redrew state boundaries linguistically in 1956, and constructed heavy-industry and scientific institutions.",
    primeMinisters: ["Jawaharlal Nehru (1947–1964)"],
    politicalDevelopments:
      "Single-party parliamentary majority coexisted with vigorous parliamentary opposition, press freedom, and federal linguistic mobilization.",
    electionsAndChanges:
      "First General Election (1951–52, 17.32 crore voters) and Second General Election (1957) consolidated secret-ballot polling administered by the independent Election Commission.",
    lawsAndAmendments:
      "First Constitutional Amendment (1951); States Reorganisation Act (1956); Hindu Marriage & Succession Acts (1955–56).",
    geographicalChanges:
      "Andhra State formed (1953); States Reorganisation Act (1956) replaced colonial provinces and princely unions with 14 linguistic States and 6 Union Territories.",
    economicDevelopments:
      "First Five-Year Plan (1951–56) prioritized agriculture/irrigation; Second Plan (Mahalanobis model, 1956–61) built Bhilai, Rourkela, and Durgapur steel plants and heavy machinery.",
    educationAndLiteracy:
      "IIT Kharagpur inaugurated (1951); UGC established (1953–56); literacy climbed from 18.33% (1951) to 28.31% by 1961.",
    populationNote: "Population grew from 36.11 crore (1951) to 43.92 crore (1961) as early disease control reduced mortality.",
    healthcare:
      "National Malaria Control/Eradication drives and rural Primary Health Centres lowered epidemic mortality.",
    defenceAndRelations:
      "Panchsheel principles (1954) and Bandung Afro-Asian solidarity alongside emerging Sino-Indian boundary friction.",
    scienceAndTech:
      "Apsara—Asia's first nuclear research reactor—went critical at Trombay (1956); TIFR and CSIR research scaled; decimal coinage adopted (1957).",
    infrastructure:
      "Construction of Bhakra Nangal Dam, Hirakud Dam, Chittaranjan Locomotive Works, and early national highway links.",
    socialDevelopment:
      "Zamindari abolition legislation, Community Development Programme (1952), and statutory Hindu personal law reforms.",
    achievements: [
      "Conducted two peaceful nationwide general elections across largely rural electorates.",
      "Created durable public engineering, steel, and research foundations.",
    ],
    challenges: [
      "Foreign exchange tightening in the late 1950s and slow pace of rural land redistribution.",
    ],
    imageKeys: ["pm-nehru", "ev-bhakra-dam", "ev-iit-kgp"],
    sourceIds: ["eci", "indiacode", "census-india"],
  },
  {
    id: "1960-1970",
    range: "1960–1970",
    title: "Agriculture, Wars and National Transformation",
    overview:
      "A testing decade spanning two border wars, leadership succession after Nehru's passing, the Green Revolution food breakthrough, bank nationalisation, and the birth of ISRO.",
    primeMinisters: ["Jawaharlal Nehru", "Gulzarilal Nanda (Acting)", "Lal Bahadur Shastri", "Indira Gandhi"],
    politicalDevelopments:
      "Smooth constitutional successions in 1964 and 1966 proved democratic institutional stability; the 1967 elections broke single-party monopoly in several states.",
    electionsAndChanges:
      "1962 and 1967 General Elections saw regional parties form coalition governments (Samyukta Vidhayak Dal) across northern states; Congress split in 1969.",
    lawsAndAmendments:
      "Official Languages Act (1963); 16th Amendment (1963); Banking Companies (Acquisition and Transfer of Undertakings) Ordinance/Act (1969).",
    geographicalChanges:
      "Bifurcation of Bombay into Maharashtra & Gujarat (1960); Liberation of Goa, Daman & Diu (1961); Nagaland (1963); Punjab Reorganisation creating Haryana & Chandigarh UT (1966).",
    economicDevelopments:
      "Severe 1965–66 droughts forced PL-480 wheat imports before Green Revolution high-yield seeds and 1969 bank nationalisation transformed rural grain and credit.",
    educationAndLiteracy:
      "NCERT established (1961); Kothari Commission (1964–66) laid down the 10+2+3 framework reflected in the 1968 National Education Policy.",
    populationNote: "Population expansion accelerated (decadal growth peaked at +24.80% between 1961 and 1971).",
    healthcare:
      "Family planning integration with rural clinics and Sample Registration System (SRS) launched late in the decade for systematic vital tracking.",
    defenceAndRelations:
      "1962 Sino-Indian border conflict and 1965 India–Pakistan War underscored the necessity of self-reliant defence logistics and food security ('Jai Jawan Jai Kisan').",
    scienceAndTech:
      "INCOSPAR (1962) launched first sounding rocket from Thumba (1963); ISRO formally founded on 15 August 1969; Tarapur nuclear station commissioned (1969).",
    infrastructure:
      "Border Roads Organisation expanded Himalayan connectivity; Food Corporation of India (1965) built national buffer grain storage.",
    socialDevelopment:
      "Shift toward Minimum Support Price (MSP) procurement stabilized farm incomes in irrigated belts.",
    achievements: [
      "Rebounded from acute 1965–67 droughts into sustained Green Revolution wheat output.",
      "Demonstrated orderly democratic succession twice within two years.",
    ],
    challenges: [
      "Devaluation pressures (1966), border security vulnerabilities, and regional coalition instability after 1967.",
    ],
    imageKeys: ["pm-shastri", "ev-green-revolution", "pm-indira"],
    sourceIds: ["pmindia-archive", "pib", "rbi"],
  },
  {
    id: "1970-1980",
    range: "1970–1980",
    title: "War, Green Revolution and Emergency",
    overview:
      "Marked by the 1971 victory liberating Bangladesh, the Basic Structure constitutional doctrine (1973), Pokhran-I, Aryabhata, the 1975–77 Emergency, and India's first non-Congress Union government.",
    primeMinisters: ["Indira Gandhi", "Morarji Desai", "Charan Singh"],
    politicalDevelopments:
      "High executive centralisation culminated in the June 1975 Internal Emergency, followed by restoration of civil liberties and the historic March 1977 Janata alternation of power.",
    electionsAndChanges:
      "1971 landslide; 1977 General Election delivered India's first non-Congress government led by Morarji Desai; internal Janata fissures prompted early 1980 polls.",
    lawsAndAmendments:
      "Privy Purses Abolition (26th Amendment, 1971); Kesavananda Bharati Basic Structure ruling (1973); 42nd Amendment (1976) & restorative 44th Amendment (1978).",
    geographicalChanges:
      "Himachal Pradesh elevated to statehood (1971); North-Eastern Areas (Reorganisation) Act created Manipur, Tripura & Meghalaya (1972); Sikkim acceded as 22nd State (1975).",
    economicDevelopments:
      "1973 global oil shock raised inflation before Operation Flood (White Revolution) scaled dairy cooperatives and Green Revolution gains cut grain imports.",
    educationAndLiteracy:
      "42nd Amendment moved Education to the Concurrent List; national literacy progressed to ~43.57% by 1981 (aged 7+ methodology adopted).",
    populationNote: "Census 1971 recorded 54.82 crore; 1981 recorded 68.33 crore.",
    healthcare:
      "Expanded Programme on Immunisation (EPI) initiated in 1978; smallpox eradicated from India in the mid-1970s (WHO certified 1977).",
    defenceAndRelations:
      "Decisive 1971 War leading to independent Bangladesh and Simla Agreement (1972); Pokhran-I peaceful nuclear explosion (18 May 1974).",
    scienceAndTech:
      "First indigenous satellite Aryabhata launched (19 April 1975); Satellite Instructional Television Experiment (SITE) beamed educational TV to villages.",
    infrastructure:
      "National Thermal Power Corporation (NTPC, 1975) and rural electrification scaling accelerated.",
    socialDevelopment:
      "Bonded Labour System (Abolition) Act (1976) and expansion of public sector banking into unbanked districts.",
    achievements: [
      "Judicial confirmation of Constitutional Basic Structure doctrine and peaceful democratic restoration via the 1977 ballot.",
      "Successful orbital entry of Aryabhata and smallpox elimination.",
    ],
    challenges: [
      "Suspension of fundamental civil liberties during the 1975–77 Emergency and coalition fragmentation in 1979.",
    ],
    imageKeys: ["ev-1971-surrender", "ev-aryabhata", "pm-desai"],
    sourceIds: ["sansad", "indiacode", "isro"],
  },
  {
    id: "1980-1990",
    range: "1980–1990",
    title: "Technology, Political Changes and Modernisation",
    overview:
      "Saw computerisation of rail ticketing and banking, telecom expansion via C-DOT, first Indian human spaceflight (1984), anti-defection and youth voting reforms, and the transition to coalition politics.",
    primeMinisters: ["Indira Gandhi", "Rajiv Gandhi", "V. P. Singh"],
    politicalDevelopments:
      "Indira Gandhi's assassination in 1984 led to Rajiv Gandhi's record mandate; late-decade Bofors controversies and Mandal–Kamandal realignments inaugurated National Front coalition politics.",
    electionsAndChanges:
      "1984 General Election yielded 400+ Lok Sabha seats; 1989 General Election produced a hung Parliament and V. P. Singh's National Front minority government.",
    lawsAndAmendments:
      "52nd Amendment (Anti-Defection Law / Tenth Schedule, 1985); 61st Amendment lowering voting age from 21 to 18 (1988); Environment Protection Act (1986).",
    geographicalChanges:
      "Statehood conferred on Mizoram and Arunachal Pradesh (Feb 1987) and Goa (May 1987), creating 25 States.",
    economicDevelopments:
      "Gradual delicensing and excise/tax adjustments lifted average growth above 5% (breaking the earlier low-growth trend), though rising fiscal & external borrowing seeded 1991 stress.",
    educationAndLiteracy:
      "National Policy on Education (1986) launched Navodaya Vidyalayas and Operation Blackboard; literacy climbed to 52.21% by 1991.",
    populationNote: "Census growth began moderating gently from its 1971 peak toward +23.87% across 1981–91.",
    healthcare:
      "Universal Immunisation Programme (1985) expanded vaccine cold-chain outreach; life expectancy crossed ~58 years.",
    defenceAndRelations:
      "Integrated Guided Missile Programme (IGMDP, 1983) under Dr. A. P. J. Abdul Kalam; Operation Meghdoot (Siachen, 1984); IPKF deployment in Sri Lanka (1987–90).",
    scienceAndTech:
      "Rohini SLV-3 orbital launch (1980); Rakesh Sharma aboard Soyuz T-11 (1984); C-DOT digital telecom exchanges; C-DAC formed (1988) leading to PARAM supercomputing.",
    infrastructure:
      "Computerised railway Passenger Reservation System (1986), Maruti-Suzuki auto localisation, and Kolkata Metro opening (India's first metro line, 1984).",
    socialDevelopment:
      "Shah Bano legislative debate, environmental awareness post-Bhopal tragedy (1984), and Mandal Commission OBC reservation trigger (1990).",
    achievements: [
      "Pioneered telecom, computerisation, missile R&D, and lowered voting age to 18.",
    ],
    challenges: [
      "Widening fiscal & Balance of Payments deficits and Punjab/Assam/J&K internal security strains.",
    ],
    imageKeys: ["pm-rajiv", "ev-rakesh-sharma", "pm-vpsingh"],
    sourceIds: ["indiacode", "isro", "rbi"],
  },
  {
    id: "1990-2000",
    range: "1990–2000",
    title: "Economic Liberalisation and a New India",
    overview:
      "The pivotal 1991 economic reforms opened India's economy to global markets, the 73rd/74th Amendments empowered local democracy, Pokhran-II affirmed deterrence, and IT services emerged globally.",
    primeMinisters: ["Chandra Shekhar", "P. V. Narasimha Rao", "Atal Bihari Vajpayee", "H. D. Deve Gowda", "I. K. Gujral"],
    politicalDevelopments:
      "Coalition era took root cleanly across United Front and NDA governments as regional parties became central partners in national governance.",
    electionsAndChanges:
      "Three national elections (1991, 1996, 1998, 1999) reflected competitive multi-party federalism and T. N. Seshan's Election Commission enforcement of Model Code.",
    lawsAndAmendments:
      "New Industrial Policy (1991); SEBI Act (1992); landmark 73rd & 74th Amendments institutionalizing Panchayati Raj & Municipalities with one-third women's seats (1992).",
    geographicalChanges:
      "Preparations completed for peaceful reorganization of MP, UP, and Bihar to form three new states in 2000; National Capital Territory of Delhi established (69th Amendment, 1991).",
    economicDevelopments:
      "1991 Balance of Payments crisis catalyzed rupee convertibility on current account, tariff reductions, FDI liberalisation, private banking/aviation entry, and software export surge.",
    educationAndLiteracy:
      "District Primary Education Programme (DPEP) and IT engineering expansion; Census literacy jumped over 12 points to 64.83% by 2001.",
    populationNote: "Total fertility rate declined steadily below 3.4 births/woman by 2000; population stood at 102.87 crore in 2001.",
    healthcare:
      "Pulse Polio Immunisation Campaign launched nationally (1995); SRS began tracking Maternal Mortality systematically.",
    defenceAndRelations:
      "Pokhran-II nuclear tests (May 1998) and Lahore Declaration followed by Operation Vijay Victory in the May–July 1999 Kargil War.",
    scienceAndTech:
      "PSLV achieved operational reliability (1994); PARAM 10000 supercomputer; consumer Internet launched (VSNL, 15 Aug 1995); Y2K propelled Indian IT services.",
    infrastructure:
      "New Telecom Policy (1999) lowered call tariffs and spurred mobile growth; Golden Quadrilateral highway programme announced (1998–99).",
    socialDevelopment:
      "Expansion of women's grassroots leadership across millions of Panchayat seats and rising middle-class formal employment.",
    achievements: [
      "Prevented sovereign default in 1991 and unleashed sustained private enterprise & IT competitiveness.",
      "Empowered rural and urban local self-governments constitutionally.",
    ],
    challenges: [
      "Frequent coalition turnovers (1996–98), uneven rural infrastructure, and Kargil high-altitude conflict.",
    ],
    imageKeys: ["pm-narasimharao", "ev-rbi", "ev-kargil"],
    sourceIds: ["finmin", "rbi", "indiacode"],
  },
  {
    id: "2000-2010",
    range: "2000–2010",
    title: "Infrastructure, Digital Growth and Economic Expansion",
    overview:
      "Rapid GDP growth, Golden Quadrilateral highways, Delhi Metro, landmark rights-based laws (RTI, MGNREGA, RTE), Aadhaar's launch, and India's first lunar probe Chandrayaan-1.",
    primeMinisters: ["Atal Bihari Vajpayee (1998–2004)", "Manmohan Singh (2004–2014)"],
    politicalDevelopments:
      "Full five-year coalition terms under NDA (1999–2004) and UPA (2004–2009, 2009–2014) demonstrated coalition governance maturity.",
    electionsAndChanges:
      "Electronic Voting Machines (EVMs) deployed universally across all constituencies for the first time in the 2004 General Election.",
    lawsAndAmendments:
      "86th Amendment making education a Fundamental Right (Art. 21A, 2002); RTI Act (2005); MGNREGA (2005); RTE Act (2009); Forest Rights Act (2006).",
    geographicalChanges:
      "Chhattisgarh, Uttarakhand, and Jharkhand formed in November 2000, raising the Republic to 28 States.",
    economicDevelopments:
      "High-growth expansion pushed nominal GDP from $468B (2000) to $1.71T (2010); IT/BPO services scaled globally while India weathered the 2008 Global Financial Crisis via domestic demand.",
    educationAndLiteracy:
      "Sarva Shiksha Abhiyan (2001), Mid-Day Meal expansion, and RTE (2009) drove literacy from 64.83% (2001) to 74.04% (2011) alongside female literacy jump to 65.46%.",
    populationNote: "2001 Census (102.87 crore) and preparation for 2011 Census (121.09 crore; decadal growth slowed to +17.64%).",
    healthcare:
      "National Rural Health Mission (NRHM, 2005) deployed ASHA community health workers nationwide, cutting infant & maternal mortality sharply.",
    defenceAndRelations:
      "Indo-US Civil Nuclear Agreement (2005–08); naval anti-piracy patrols; coastal security revamp following 2008 Mumbai terror attacks.",
    scienceAndTech:
      "Chandrayaan-1 (Oct 2008) confirmed lunar water molecules; UIDAI established (2009) issuing first Aadhaar ID in 2010.",
    infrastructure:
      "Golden Quadrilateral 4/6-lane highways, Delhi Metro launch (Dec 2002), airport PPP modernisation, and explosion in mobile telephony.",
    socialDevelopment:
      "Rural wage employment guarantee under MGNREGA and rapid fall in extreme consumption poverty mid-decade.",
    achievements: [
      "Enacted transformative rights legislation (RTI, RTE, MGNREGA) alongside nationwide EVMs and highway/metro modernisation.",
    ],
    challenges: [
      "Late-decade food inflation spikes (2009–10) and governance/allocation scrutiny around infrastructure contracts.",
    ],
    imageKeys: ["pm-vajpayee", "ev-delhi-metro", "ev-chandrayaan-1"],
    sourceIds: ["worldbank-india", "isro", "indiacode"],
  },
  {
    id: "2010-2020",
    range: "2010–2020",
    title: "Digital India, Reforms and New Infrastructure",
    overview:
      "Marked by Digital Public Infrastructure (Aadhaar + Jan Dhan + UPI), nationwide GST unification, Mangalyaan reaching Mars on its maiden try, WHO polio-free status (2014), and J&K reorganisation.",
    primeMinisters: ["Manmohan Singh (2004–2014)", "Narendra Modi (2014–Present)"],
    politicalDevelopments:
      "In 2014, BJP won the first single-party Lok Sabha majority since 1984 and expanded its majority in 2019; NITI Aayog replaced the Planning Commission (2015).",
    electionsAndChanges:
      "2014 and 2019 General Elections saw record turnout (>67% in 2019) and deployment of VVPAT paper audit trails across all polling stations.",
    lawsAndAmendments:
      "National Food Security Act (2013); 101st Amendment enacting GST (2016–17); Insolvency & Bankruptcy Code (2016); Triple Talaq Act (2019); J&K Reorganisation Act (2019).",
    geographicalChanges:
      "Telangana created as 29th State (2 June 2014); in August 2019 Article 370 special status was abrogated and Jammu & Kashmir was reorganised into two Union Territories (J&K and Ladakh), yielding 28 States.",
    economicDevelopments:
      "Demonetisation (Nov 2016), GST unified tax rail (2017), UPI instant payments (2016), corporate tax cut (2019), and Startup India formalised digital commerce.",
    educationAndLiteracy:
      "Near-universal elementary enrolment and rising female higher-education participation; preparatory drafting of NEP 2020.",
    populationNote: "2011 Census (121.09 crore) remains latest official count; decadal fertility dropped toward replacement (~2.05 by 2020).",
    healthcare:
      "WHO certified India Polio-Free in March 2014; Mission Indradhanush expanded child vaccination; Ayushman Bharat (PM-JAY) launched in 2018.",
    defenceAndRelations:
      "Creation of Chief of Defence Staff (CDS, 2019), Rafale induction, surgical/Balakot counter-terror doctrine, and International Solar Alliance co-founding.",
    scienceAndTech:
      "Mars Orbiter Mission entered Martian orbit (2014); PSLV launched 104 satellites (2017); Chandrayaan-2 orbiter (2019); UPI & India Stack global recognition.",
    infrastructure:
      "Highways expanded past 1.3 lakh km, aggressive broad-gauge railway electrification, BharatNet rural optical fibre, and massive solar capacity jump.",
    socialDevelopment:
      "Over 38+ crore Jan Dhan accounts by 2020, Swachh Bharat rural sanitation expansion, Ujjwala clean cooking LPG, and DBT welfare transfers.",
    achievements: [
      "Built world-leading Digital Public Infrastructure (UPI/Aadhaar) and eradicated wild polio.",
      "Reached Martian orbit on maiden attempt via Mangalyaan.",
    ],
    challenges: [
      "NBFC/banking non-performing assets mid-decade, slowdown heading into 2019, and urban air pollution.",
    ],
    imageKeys: ["pm-manmohan", "ev-mangalyaan", "ev-upi"],
    sourceIds: ["isro", "finmin", "who-india"],
  },
  {
    id: "2020-2026",
    range: "2020–2026",
    title: "Contemporary India (2026 Ongoing)",
    overview:
      "Navigated the COVID-19 pandemic via >220 crore vaccine doses and digital CoWIN delivery, landed Chandrayaan-3 on the lunar south pole, launched Aditya-L1, hosted G20 2023, and enacted women's legislative reservation (Note: 2026 is ongoing).",
    primeMinisters: ["Narendra Modi (2014–Present)"],
    politicalDevelopments:
      "Inauguration of the New Parliament Building (May 2023); 18th Lok Sabha General Election (2024) returned a third consecutive NDA coalition government.",
    electionsAndChanges:
      "2024 General Election across 543 constituencies reaffirmed coalition stability with BJP at 240 seats supported by NDA allies.",
    lawsAndAmendments:
      "Farm Laws enacted (2020) and repealed (2021); Women's Reservation Act (106th Amendment, 2023); Bharatiya Nyaya Sanhita & criminal code overhaul (enforced 2024); Waqf & digital data governance.",
    geographicalChanges:
      "Merger of Dadra & Nagar Haveli and Daman & Diu (Jan 2020) set India's current federation at 28 States and 8 Union Territories.",
    economicDevelopments:
      "COVID contraction (-5.8% real GDP in 2020) rebounded strongly (~7.2% in 2023, ~7.1% in 2024, ~$3.76T nominal GDP); PLI & Semiconductor Mission pushed domestic electronics/chip manufacturing.",
    educationAndLiteracy:
      "National Education Policy (NEP 2020) rollout with 5+3+3+4 schooling and digital university initiatives; Census 2021 was deferred due to pandemic.",
    populationNote: "No post-2011 official Census has completed yet; international UN/WDI estimates place India as the world's most populous nation.",
    healthcare:
      "Over 220 crore COVID-19 vaccine doses administered via CoWIN; eSanjeevani telemedicine and Ayushman Bharat Digital Mission expanded.",
    defenceAndRelations:
      "Commissioning of indigenous aircraft carrier INS Vikrant (2022), Agnipath recruitment reform, HAL Tejas expansion, and 2023 G20 New Delhi Leaders' Consensus.",
    scienceAndTech:
      "Chandrayaan-3 lunar south-pole landing (Aug 2023); Aditya-L1 L1 solar halo orbit (Jan 2024); Gp Capt Shubhanshu Shukla's Axiom-4 ISS flight (Jun–Jul 2025); Gaganyaan uncrewed/crewed progression through 2026.",
    infrastructure:
      "Dedicated Freight Corridors, Vande Bharat semi-high-speed trains, 1,46,000+ km National Highways, ~95%+ broad-gauge rail electrification, and >200 GW renewable capacity.",
    socialDevelopment:
      "Expansion of Jal Jeevan piped drinking water, PM-KISAN & digital Direct Benefit Transfers, and 33% statutory parliamentary women's reservation.",
    achievements: [
      "First country to soft-land near the Moon's south pole and fourth in space solar L1 halo operations.",
      "Administered one of the largest public vaccination & real-time UPI payment programmes globally.",
    ],
    challenges: [
      "Job creation for youth cohorts, urban air quality/climate resilience, and completing the pending decadal Census.",
    ],
    imageKeys: ["pm-modi", "ev-chandrayaan-3", "ev-parliament-new", "ev-g20-delhi", "ev-shukla-ax4"],
    sourceIds: ["isro", "worldbank-india", "pib"],
  },
];

// Preserved backward-compatible export used by existing history checks
export const HISTORY_PERIODS = HISTORICAL_ERAS.map((e) => ({
  id: e.id,
  range: e.range,
  title: e.title,
  image: `/images/history/${e.imageKeys[0] || "ev-republic-1950"}.jpg`,
  primeMinisters: e.primeMinisters,
  overview: e.overview,
  events: [
    { year: e.range, category: "Political", title: e.title, desc: e.politicalDevelopments },
    { year: e.range, category: "Laws & Reforms", title: "Constitutional & Statutory Highlights", desc: e.lawsAndAmendments },
  ],
  economicDevelopments: e.economicDevelopments,
  scientificAchievements: e.scienceAndTech,
}));

export const PRIME_MINISTERS = [
  {
    id: "nehru",
    order: "1st Prime Minister",
    name: "Jawaharlal Nehru",
    party: "Indian National Congress (INC)",
    tenure: "15 Aug 1947 – 27 May 1964",
    eraPeriod: "1947–1967",
    imageKey: "pm-nehru",
    events: "Independence transition, Republic Constitution (1950), first 3 General Elections, 1956 States Reorganisation, 1962 Sino-Indian Conflict.",
    policies: "Five-Year Plans, Mixed Economy, Public-Sector Steel/Dams, IITs & CSIR, Non-Aligned Movement.",
  },
  {
    id: "nanda",
    order: "Acting PM (Twice)",
    name: "Gulzarilal Nanda",
    party: "Indian National Congress (INC)",
    tenure: "27 May – 9 Jun 1964; 11 Jan – 24 Jan 1966",
    eraPeriod: "1947–1967",
    imageKey: "pm-nanda",
    events: "Maintained constitutional executive continuity immediately following the deaths of Nehru (1964) and Shastri (1966).",
    policies: "Caretaker cabinet stability and orderly parliamentary party leadership transitions.",
  },
  {
    id: "shastri",
    order: "2nd Prime Minister",
    name: "Lal Bahadur Shastri",
    party: "Indian National Congress (INC)",
    tenure: "9 Jun 1964 – 11 Jan 1966",
    eraPeriod: "1947–1967",
    imageKey: "pm-shastri",
    events: "1965 India–Pakistan War, Tashkent Declaration (Jan 1966), severe mid-60s drought response.",
    policies: "'Jai Jawan Jai Kisan', early Green Revolution foodgrain push, National Dairy Development Board (NDDB, 1965).",
  },
  {
    id: "indira",
    order: "3rd Prime Minister",
    name: "Indira Gandhi",
    party: "Indian National Congress / INC (I)",
    tenure: "24 Jan 1966 – 24 Mar 1977; 14 Jan 1980 – 31 Oct 1984",
    eraPeriod: "1967–1977",
    imageKey: "pm-indira",
    events: "1969 Congress split, 1971 War & Bangladesh liberation, 1974 Pokhran-I, 1975–77 Emergency, 1980 return to office, Operation Blue Star (1984).",
    policies: "1969 Bank Nationalisation, Abolition of Privy Purses, Green Revolution consolidation, 42nd Amendment, early IGMDP missile launch.",
  },
  {
    id: "desai",
    order: "4th Prime Minister",
    name: "Morarji Desai",
    party: "Janata Party",
    tenure: "24 Mar 1977 – 28 Jul 1979",
    eraPeriod: "1977–1989",
    imageKey: "pm-desai",
    events: "Led India's first non-Congress Union Government after the March 1977 election ending the Emergency era.",
    policies: "44th Constitutional Amendment restoring Fundamental Rights & Emergency safeguards; dismantled emergency press curbs.",
  },
  {
    id: "charan",
    order: "5th Prime Minister",
    name: "Charan Singh",
    party: "Janata Party (Secular)",
    tenure: "28 Jul 1979 – 14 Jan 1980",
    eraPeriod: "1977–1989",
    imageKey: "pm-charan",
    events: "Headed brief coalition government during the 1979 Janata realignment prior to the 1980 General Election.",
    policies: "Agrarian advocacy and rural farm-pricing focus.",
  },
  {
    id: "rajiv",
    order: "6th Prime Minister",
    name: "Rajiv Gandhi",
    party: "Indian National Congress (I)",
    tenure: "31 Oct 1984 – 2 Dec 1989",
    eraPeriod: "1977–1989",
    imageKey: "pm-rajiv",
    events: "Assumed office after Indira Gandhi's assassination; 400+ seat 1984 mandate; Punjab & Assam Accords (1985); IPKF deployment.",
    policies: "C-DOT telecom revolution, computerisation, Anti-Defection Law (52nd Amend.), Voting Age lowered to 18 (61st Amend.), NEP 1986.",
  },
  {
    id: "vpsingh",
    order: "7th Prime Minister",
    name: "V. P. Singh",
    party: "Janata Dal (National Front)",
    tenure: "2 Dec 1989 – 10 Nov 1990",
    eraPeriod: "1989–2014",
    imageKey: "pm-vpsingh",
    events: "Led India's first multi-party coalition supported externally by both Left Front and BJP after 1989 elections.",
    policies: "Implemented Mandal Commission 27% OBC quota in Union civil services; Inter-State Council established.",
  },
  {
    id: "chandrashekhar",
    order: "8th Prime Minister",
    name: "Chandra Shekhar",
    party: "Samajwadi Janata Party (Rashtriya)",
    tenure: "10 Nov 1990 – 21 Jun 1991",
    eraPeriod: "1989–2014",
    imageKey: "pm-chandrashekhar",
    events: "Governed during acute 1990–91 Gulf oil shock and external foreign-exchange crisis prior to 1991 polls.",
    policies: "Managed sovereign liquidity measures (gold pledge) before 1991 general elections.",
  },
  {
    id: "narasimharao",
    order: "9th Prime Minister",
    name: "P. V. Narasimha Rao",
    party: "Indian National Congress (I)",
    tenure: "21 Jun 1991 – 16 May 1996",
    eraPeriod: "1989–2014",
    imageKey: "pm-narasimharao",
    events: "Completed full 5-year minority-to-majority term overseeing India's pivot out of the 1991 Balance of Payments crisis.",
    policies: "1991 LPG Economic Liberalisation (with Finance Minister Dr. Manmohan Singh), Look East Policy, 73rd/74th Panchayati Raj Amendments.",
  },
  {
    id: "vajpayee",
    order: "10th Prime Minister",
    name: "Atal Bihari Vajpayee",
    party: "Bharatiya Janata Party (NDA)",
    tenure: "16 May – 1 Jun 1996; 19 Mar 1998 – 22 May 2004",
    eraPeriod: "1989–2014",
    imageKey: "pm-vajpayee",
    events: "Led 13-day 1996 ministry, then coalition NDA from 1998–2004 through 1998 Pokhran-II & 1999 Kargil conflict.",
    policies: "Golden Quadrilateral highways, Sarva Shiksha Abhiyan, New Telecom Policy (1999), FRBM fiscal law, disinvestment ministry, 86th Amendment.",
  },
  {
    id: "devegowda",
    order: "11th Prime Minister",
    name: "H. D. Deve Gowda",
    party: "Janata Dal (United Front)",
    tenure: "1 Jun 1996 – 21 Apr 1997",
    eraPeriod: "1989–2014",
    imageKey: null, // Excluded GFDL-only Wikimedia file; neutral archival placeholder rendered cleanly
    events: "Headed the 13-party United Front coalition following the fractured 1996 general election.",
    policies: "North-East economic package, Delhi Metro clearance, rural irrigation & minimum needs emphasis.",
  },
  {
    id: "gujral",
    order: "12th Prime Minister",
    name: "I. K. Gujral",
    party: "Janata Dal (United Front)",
    tenure: "21 Apr 1997 – 19 Mar 1998",
    eraPeriod: "1989–2014",
    imageKey: "pm-gujral",
    events: "Led second United Front government during India's 50th Independence anniversary before coalition withdrawal triggered 1998 polls.",
    policies: "Gujral Doctrine advocating non-reciprocal diplomatic goodwill with smaller South Asian neighbours; Prasar Bharati autonomy step.",
  },
  {
    id: "manmohan",
    order: "13th Prime Minister",
    name: "Manmohan Singh",
    party: "Indian National Congress (UPA)",
    tenure: "22 May 2004 – 26 May 2014",
    eraPeriod: "1989–2014",
    imageKey: "pm-manmohan",
    events: "Two consecutive UPA coalition terms covering high mid-2000s growth, 2008 Global Financial Crisis, and Chandrayaan-1 / Mangalyaan launch.",
    policies: "RTI Act (2005), MGNREGA (2005), RTE Act (2009), Indo-US Nuclear Deal (2008), National Food Security Act (2013), Aadhaar launch (2009).",
  },
  {
    id: "modi",
    order: "14th Prime Minister",
    name: "Narendra Modi",
    party: "Bharatiya Janata Party (NDA)",
    tenure: "26 May 2014 – Present",
    eraPeriod: "2014–2024",
    imageKey: "pm-modi",
    events: "Single-party Lok Sabha majorities in 2014 & 2019; 2024 NDA coalition return; Chandrayaan-3 landing; 2023 New Delhi G20 Summit.",
    policies: "GST (2017), Digital India & UPI scaling, Jan Dhan & Ayushman Bharat, IBC (2016), J&K Reorganisation (2019), NEP 2020, 106th Women's Reservation Act.",
  },
];

export const POLITICAL_ERAS = [
  {
    id: "1947-1967",
    range: "1947–1967",
    title: "Early Congress Dominance & Institutional Foundation",
    summary:
      "The Indian National Congress won consecutive parliamentary and most state assembly majorities in 1951–52, 1957, and 1962 while building Parliament, independent courts, ECI, and federal linguistic states.",
  },
  {
    id: "1967-1977",
    range: "1967–1977",
    title: "Political Competition & Congress Split",
    summary:
      "The 1967 elections ushered non-Congress coalition governments in several states; Congress split in 1969, Indira Gandhi consolidated power after 1971, and the 1975–77 Emergency sharply tested constitutional checks.",
  },
  {
    id: "1977-1989",
    range: "1977–1989",
    title: "First Non-Congress Government & Transitions",
    summary:
      "Voters elected the Janata Party coalition in 1977, establishing peaceful national power alternation; Congress returned in 1980 and secured its largest Lok Sabha tally in 1984 before regional and social movements reshaped politics.",
  },
  {
    id: "1989-2014",
    range: "1989–2014",
    title: "Multi-Party Coalition Era",
    summary:
      "Across seven general elections (1989–2009), no single party held a Lok Sabha majority. National Front, United Front, NDA, and UPA coalitions balanced state-based parties with national economic and rights legislation.",
  },
  {
    id: "2014-2024",
    range: "2014–2024",
    title: "BJP-Led Majority Governments",
    summary:
      "The Bharatiya Janata Party won single-party Lok Sabha majorities in 2014 and 2019 within the NDA framework, implementing GST, J&K reorganisation, IBC, digital welfare rails, and the 106th Amendment.",
  },
  {
    id: "2024-present",
    range: "2024–Present",
    title: "NDA Coalition Government (18th Lok Sabha)",
    summary:
      "Following the 2024 General Election (BJP 240 seats), governance returned to an NDA coalition mandate alongside an enlarged parliamentary opposition.",
  },
];

export const MAP_EVOLUTION_PERIODS = [
  {
    year: "1947",
    title: "Independence & Princely State Integration (1947–49)",
    highlightIds: ["RJ", "MP", "GJ", "MH", "TS", "KA", "OD", "HP", "PB", "TN", "UP", "BR", "WB", "AS", "KL", "JK", "LA"],
    capitalNote: "New Delhi (Union Capital)",
    status: "Dominion of India — British provinces + 560+ acceding Princely States",
    statute: "Indian Independence Act, 1947 & Instruments of Accession",
    explanation:
      "Upon independence on 15 August 1947, Partition divided Punjab and Bengal while India unified hundreds of princely states through Instruments of Accession overseen by Sardar Patel and V. P. Menon.",
  },
  {
    year: "1950",
    title: "Constitutional Classification: Part A, B, C & D Units",
    highlightIds: ["UP", "BR", "WB", "OD", "AS", "TN", "MH", "MP", "PB", "RJ", "KL", "KA", "JK", "LA"],
    capitalNote: "Four-tier federal structure (1950 Constitution)",
    status: "Part A (former provinces), Part B (princely unions/states), Part C (Chief Commissioner territories), Part D (Andaman & Nicobar)",
    statute: "Constitution of India (First Schedule, 1950)",
    explanation:
      "When the Constitution came into force on 26 January 1950, India organized its territory into Part A, B, C, and D categories before linguistic pressures triggered boundary reform.",
  },
  {
    year: "1956",
    title: "States Reorganisation Act, 1956",
    highlightIds: ["AP", "KL", "KA", "TN", "MH", "GJ", "MP", "RJ", "PB", "UP", "BR", "WB", "OD", "AS", "JK", "LA", "DL", "HP", "TR", "MN"],
    capitalNote: "14 States & 6 Union Territories (1 Nov 1956)",
    status: "Eliminated Part A/B/C distinction; merged Travancore–Cochin–Malabar into Kerala; united Telugu regions into Andhra Pradesh",
    statute: "States Reorganisation Act, 1956 & 7th Constitutional Amendment",
    explanation:
      "Based on the Fazl Ali Commission, Parliament reorganized India largely on linguistic lines into 14 States and 6 Union Territories, strengthening democratic administration in regional languages.",
  },
  {
    year: "1960",
    title: "Creation of Maharashtra & Gujarat",
    highlightIds: ["MH", "GJ"],
    capitalNote: "Bombay (Mumbai) for Maharashtra; Ahmedabad (later Gandhinagar) for Gujarat",
    status: "Bilingual Bombay State divided into Marathi-majority Maharashtra and Gujarati-majority Gujarat",
    statute: "Bombay Reorganisation Act, 1960 (effective 1 May 1960)",
    explanation:
      "Following the Samyukta Maharashtra and Mahagujarat movements, Parliament split Bombay State into Maharashtra (15th State era) and Gujarat, plus Dadra & Nagar Haveli (1961).",
  },
  {
    year: "1966",
    title: "Punjab, Haryana & Himachal Reorganisation",
    highlightIds: ["PB", "HR", "CH", "HP"],
    capitalNote: "Chandigarh designated Joint Capital & Union Territory",
    status: "Hindi-speaking plains formed Haryana (17th State); hill tracts merged into Himachal Pradesh; Punjabi-majority areas remained Punjab",
    statute: "Punjab Reorganisation Act, 1966 (effective 1 Nov 1966)",
    explanation:
      "Based on the Shah Commission, Haryana became a separate state, Chandigarh became a shared Union Territory capital, and hill districts moved to Himachal Pradesh (which attained full statehood in 1971).",
  },
  {
    year: "1972",
    title: "North-Eastern Reorganisation (Manipur, Tripura, Meghalaya)",
    highlightIds: ["MN", "TR", "ML", "AS", "AR", "MZ", "NL"],
    capitalNote: "Imphal, Agartala, Shillong",
    status: "Manipur, Tripura, and Meghalaya became full States; Arunachal Pradesh (NEFA) & Mizoram formed as UTs (Nagaland became State earlier in Dec 1963)",
    statute: "North-Eastern Areas (Reorganisation) Act, 1971 (effective 21 Jan 1972)",
    explanation:
      "Carved autonomous administrative units out of Assam to recognize distinct linguistic, tribal, and cultural identities across Northeast India.",
  },
  {
    year: "1975",
    title: "Integration of Sikkim as 22nd State",
    highlightIds: ["SK"],
    capitalNote: "Gangtok (Capital of Sikkim)",
    status: "Full 22nd State of the Indian Union following 1975 referendum",
    statute: "Constitution (Thirty-sixth Amendment) Act, 1975 (16 May 1975)",
    explanation:
      "Following a special assembly resolution and public referendum ending Chogyal monarchy, Sikkim joined the Republic as a full-fledged State.",
  },
  {
    year: "1987",
    title: "Statehood of Mizoram, Arunachal Pradesh & Goa",
    highlightIds: ["MZ", "AR", "GA", "DD"],
    capitalNote: "Aizawl, Itanagar, Panaji",
    status: "Mizoram (Feb 1987), Arunachal Pradesh (Feb 1987), and Goa (May 1987) attained full statehood (Daman & Diu retained as UT)",
    statute: "53rd, 55th & 56th Constitutional Amendment / Reorganisation Acts (1987)",
    explanation:
      "Mizoram Peace Accord (1986) paved the way for Mizoram statehood alongside Arunachal Pradesh and Goa, taking India to 25 States.",
  },
  {
    year: "2000",
    title: "Formation of Chhattisgarh, Uttarakhand & Jharkhand",
    highlightIds: ["CG", "UK", "JH"],
    capitalNote: "Raipur (CG), Dehradun (UK), Ranchi (JH)",
    status: "Carved out of Madhya Pradesh (1 Nov), Uttar Pradesh (9 Nov), and Bihar (15 Nov)",
    statute: "MP, UP & Bihar Reorganisation Acts, 2000",
    explanation:
      "Three resource-rich tribal and Himalayan regions gained focused state administrations through peaceful legislative consensus, expanding India to 28 States.",
  },
  {
    year: "2014",
    title: "Creation of Telangana (29th State)",
    highlightIds: ["TS", "AP"],
    capitalNote: "Hyderabad (shared interim capital); Amaravati planned for Andhra Pradesh",
    status: "10 districts separated from undivided Andhra Pradesh to form Telangana",
    statute: "Andhra Pradesh Reorganisation Act, 2014 (effective 2 Jun 2014)",
    explanation:
      "Fulfilling a decades-long regional demand, Parliament created Telangana as India's 29th State on 2 June 2014.",
  },
  {
    year: "2019",
    title: "Jammu & Kashmir Reorganisation (Two Union Territories)",
    highlightIds: ["JK", "LA"],
    capitalNote: "Srinagar / Jammu (J&K UT) and Leh (Ladakh UT)",
    status: "Former State of J&K divided into UT of J&K (with legislature) and UT of Ladakh (without legislature)",
    statute: "Jammu and Kashmir Reorganisation Act, 2019 (effective 31 Oct 2019)",
    explanation:
      "Following Presidential Orders on Article 370, Parliament reorganised Jammu & Kashmir into two Union Territories, adjusting India to 28 States.",
  },
  {
    year: "Present",
    title: "Contemporary Federation (28 States & 8 Union Territories)",
    highlightIds: ["AP","AR","AS","BR","CG","GA","GJ","HR","HP","JH","KA","KL","MP","MH","MN","ML","MZ","NL","OD","PB","RJ","SK","TN","TS","TR","UK","UP","WB","AN","CH","DN","DL","JK","LA","LD","PY","DD"],
    capitalNote: "New Delhi (National Capital)",
    status: "28 States + 8 UTs (following merger of Dadra & Nagar Haveli and Daman & Diu on 26 Jan 2020)",
    statute: "First Schedule to the Constitution of India (Current)",
    explanation:
      "Today's Union comprises 28 States and 8 Union Territories. Map boundaries here represent modern administrative footprints to illustrate reorganisation dates cleanly without fabricating unverified border polygons.",
  },
];

export const STATE_FORMATION_LIST = [
  { year: 1953, state: "Andhra State (precursor to AP)", capital: "Kurnool / Hyderabad (1956)", act: "Andhra State Act, 1953" },
  { year: 1956, state: "14 States & 6 UTs (Kerala, MP, Mysore, etc.)", capital: "Respective State Capitals", act: "States Reorganisation Act, 1956" },
  { year: 1960, state: "Maharashtra & Gujarat", capital: "Mumbai / Gandhinagar", act: "Bombay Reorganisation Act, 1960" },
  { year: 1963, state: "Nagaland (16th State)", capital: "Kohima", act: "State of Nagaland Act, 1962" },
  { year: 1966, state: "Haryana (17th State) & Chandigarh UT", capital: "Chandigarh", act: "Punjab Reorganisation Act, 1966" },
  { year: 1971, state: "Himachal Pradesh (18th State)", capital: "Shimla", act: "State of Himachal Pradesh Act, 1970" },
  { year: 1972, state: "Manipur, Tripura & Meghalaya", capital: "Imphal / Agartala / Shillong", act: "North-Eastern Areas (Reorg.) Act, 1971" },
  { year: 1975, state: "Sikkim (22nd State)", capital: "Gangtok", act: "36th Constitutional Amendment, 1975" },
  { year: 1987, state: "Mizoram, Arunachal Pradesh & Goa", capital: "Aizawl / Itanagar / Panaji", act: "1986–87 Statehood Acts" },
  { year: 2000, state: "Chhattisgarh, Uttarakhand & Jharkhand", capital: "Raipur / Dehradun / Ranchi", act: "MP, UP & Bihar Reorg. Acts, 2000" },
  { year: 2014, state: "Telangana", capital: "Hyderabad", act: "Andhra Pradesh Reorganisation Act, 2014" },
  { year: 2019, state: "J&K (UT) & Ladakh (UT)", capital: "Srinagar/Jammu & Leh", act: "J&K Reorganisation Act, 2019" },
  { year: 2020, state: "DNH & Daman and Diu (Merged UT)", capital: "Daman", act: "DNH & DD Merger Act, 2019 (eff. 26 Jan 2020)" },
];
