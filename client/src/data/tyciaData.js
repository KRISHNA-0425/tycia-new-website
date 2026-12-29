/* Structured TYCIA Foundation Portfolio, Incubation Pathway, People & Insights Data */

export const TYCIA_DATA = {
  themes: [
    {
      id: "conflict",
      num: "01",
      title: "Reimagining Regions of Conflict",
      subtitle: "Local enterprise incubation and economic resilience in conflict-affected regions.",
      challenge: "Border communities along North Kashmir's Line of Control face decades of instability, restricted markets, and generational trauma—with little capital reaching local youth and women.",
      approach: "TYCIA backs proximate youth and women with catalytic capital, 3-stage enterprise training (startup, scale-up, sustainability), mental health care, and market linkages.",
      evidence: "8,000+ border-village residents reached and 200+ locally owned enterprises launched across Jammu & Kashmir since 2021.",
      heroImage: "/assets/img/jazba-cover.jpg",
      leaderQuote: {
        quote: "When border-village youth hold capital, enterprise skills, and psychological support together, livelihood becomes agency.",
        author: "Project Jazba Field Collective",
        role: "North Kashmir Border Villages"
      }
    },
    {
      id: "education",
      num: "02",
      title: "Reimagining Education",
      subtitle: "Context-first learning models built around learners' real lives and aspirations.",
      challenge: "Migrant children, tribal hamlets, mountain schools, and low-income urban students are often excluded by rigid curricula, language barriers, and STEM gender gaps.",
      approach: "TYCIA incubates bridge schools for out-of-school children, girls' STEM mentorship and scholarships, Korku mother-tongue resources, and rural smart classrooms.",
      evidence: "6,000+ students across 42 Pathshala sites (16+ years); 170+ girls in Delhi STEM streams; 7 smart classrooms in Uttarakhand.",
      heroImage: "/assets/img/pathshala-cover.jpg",
      leaderQuote: {
        quote: "I joined Pathshala having never stepped inside a school. Today, as a finance graduate leading Finance & Administration at TYCIA, I help keep those doors open.",
        author: "Pathshala First-Cohort Alumnus",
        role: "Finance & Administration Head, TYCIA Foundation"
      }
    },
    {
      id: "youth",
      num: "03",
      title: "Reimagining Youth Leadership",
      subtitle: "Building agency, perspective, and ethical leadership among emerging changemakers.",
      challenge: "Youth from marginalised and minority communities rarely access cross-cultural leadership spaces, field immersion, and peer solidarity.",
      approach: "Through cross-border leadership cohorts and rural Satpura immersions, TYCIA nurtures critical reflection and community-grounded action.",
      evidence: "Minority youth leaders from 9 countries convened via Leadership Collective, alongside Satpura Forest cohorts under Pagdandi Yatra.",
      heroImage: "/assets/img/pagdandi-1.jpg",
      leaderQuote: {
        quote: "Leadership begins when young people closest to exclusion are trusted to examine systems directly and build collective responses.",
        author: "Youth Leadership Cohort",
        role: "India & Cross-Regional Network"
      }
    },
    {
      id: "criminal-justice",
      num: "04",
      title: "Reimagining Criminal Justice",
      subtitle: "Prison reform and reintegration led by people with lived experience.",
      challenge: "Indian prisons face overcrowding, legal backlogs, post-release stigma, and scarce education or mental health pathways.",
      approach: "Co-created with justice practitioners and former prisoners, TYCIA incubates prison-reform fellowships, prison schools, gender curricula, legal aid, and helplines.",
      evidence: "11,500+ incarcerated and released individuals reached across North India since 2017; 3,200+ men and boys in Project Unlearn.",
      heroImage: "/assets/img/second-chance-cover.jpg",
      leaderQuote: {
        quote: "When former prisoners lead the models, prisons become spaces of learning, accountability, and second chances.",
        author: "Second Chance Fellowship Collective",
        role: "North India Prison Reform Network"
      }
    }
  ],

  initiatives: [
    {
      id: "project-jazba",
      name: "Project Jazba",
      theme: "conflict",
      themeLabel: "Reimagining Regions of Conflict",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "Jammu & Kashmir",
      year: "2021–Present",
      leaders: "Mohit Raj & Saanchi Marwaha with North Kashmir youth & women leaders",
      summary: "Enterprise incubation, mental health support, and market linkages for youth and women along the Line of Control.",
      challenge: "Border villages in North Kashmir face generational trauma, isolation, and scarce formal employment.",
      idea: "Equip local youth and women to build dignified, village-owned rural enterprises.",
      tyciaRole: "Co-founded the initiative; designed the 3-stage enterprise curriculum, deployed seed capital, integrated mental health care, and brokered market linkages.",
      journey: [
        "2021: Co-founded in North Kashmir border villages.",
        "2022–2023: Expanded 3-stage incubation with psychosocial support.",
        "2024–2026: Reached 8,000+ residents and 200+ local enterprises."
      ],
      model: "Direct capital grants paired with startup/scale-up/sustainability coaching, trauma-informed care, and regional market connections.",
      impact: [
        { metric: "8,000+", label: "Border residents impacted (2021–2026)" },
        { metric: "200+", label: "Youth & women-owned micro-enterprises" },
        { metric: "3 Stages", label: "Startup, scale-up & sustainability support" }
      ],
      partnerships: "Institutional enterprise partners (incl. SIDBI Swavalamban) and village institutions.",
      image: "/assets/img/jazba-cover.jpg",
      imageAlt: "Kashmiri entrepreneur standing beside Jazba Cafe in Bungus Valley, North Kashmir",
      externalUrl: "https://www.projectjazba.com/",
      externalLabel: "Visit Project Jazba microsite",
      featuredHome: true
    },
    {
      id: "second-chance",
      name: "Second Chance Fellowship",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "North India",
      year: "2017–Present",
      leaders: "Mohit Raj & Sudhir Yadav, IPS (ex-DG, Delhi Prisons), with lived-experience fellows",
      summary: "An incubator for prison reform models built by people with lived experience of incarceration.",
      challenge: "Correctional systems rarely give incarcerated or released people agency to redesign rehabilitation.",
      idea: "Back former prisoners as social entrepreneurs building schools, legal aid desks, and support hubs.",
      tyciaRole: "Co-founded and incubated the fellowship; built prison administration partnerships, curriculum, M&E, and leadership support.",
      journey: [
        "2017: Co-founded across Delhi prisons with Sudhir Yadav, IPS.",
        "2018–2020: Expanded into multi-state prison schools and legal aid hubs.",
        "2021–2022: Recognised by Ashoka Fellowship and Obama Scholars Program."
      ],
      model: "Fellowship stipends, prison-system navigation, rehabilitation design, and replication across North India.",
      impact: [
        { metric: "11,500+", label: "Incarcerated & released individuals reached (since 2017)" },
        { metric: "2 Global Honors", label: "Ashoka Fellowship (2021) & Obama Scholars (2021–22)" },
        { metric: "Multi-State", label: "Partnered with state prison departments" }
      ],
      partnerships: "Delhi Prisons Administration and state correctional departments.",
      image: "/assets/img/second-chance-cover.jpg",
      imageAlt: "Prison library inside Tihar Jail with book open to Ahimsa and inmates reading",
      externalUrl: "https://www.projectsecondchance.in/",
      externalLabel: "Visit Project Second Chance",
      featuredHome: true,
      cjPrimary: true
    },
    {
      id: "unlearn",
      name: "Unlearn",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "North India",
      year: "2018–Present",
      leaders: "TYCIA Criminal Justice & Gender Research Team",
      summary: "Research-backed 45-hour curriculum and diagnostic tool engaging men and boys to prevent sexual harm.",
      challenge: "Responses to sexual violence focus on punishment rather than the gender beliefs driving harm.",
      idea: "Help men and boys examine and transform beliefs around consent, power, and masculinity.",
      tyciaRole: "Conducted the 300-person study; authored the 45-hour curriculum and diagnostic tool; delivered prison and urban cohorts.",
      journey: [
        "2018: Emerged from an empirical study of 300 incarcerated men.",
        "2019–2020: Won Swedish Institute Gender Leader Lab & ILSS Awards.",
        "2021–Present: Scaled across North India prison and urban cohorts."
      ],
      model: "45-hour facilitation paired with a pre/post diagnostic tool tracking shifts in consent, masculinity, and civics.",
      impact: [
        { metric: "3,200+", label: "Men & boys engaged across North India" },
        { metric: "300 Men", label: "Foundational empirical research study" },
        { metric: "45 Hours", label: "Curriculum + gender-belief diagnostic tool" }
      ],
      partnerships: "Recognised by Swedish Institute Gender Leader Lab and ILSS.",
      image: "/assets/img/unlearn-cover.jpg",
      imageAlt: "Participant writing reflective response during a Project Unlearn workshop",
      externalUrl: "https://www.projectunlearn.in/",
      externalLabel: "Visit projectunlearn.in",
      featuredHome: true,
      cjPrimary: true
    },
    {
      id: "pathshala",
      name: "Pathshala",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Founded by TYCIA",
      stage: "Independent / Alumni",
      geography: "Delhi",
      year: "2010–Present",
      leaders: "Mohit Raj & Saanchi Marwaha with Pathshala alumni educators",
      summary: "Bridge-learning model helping out-of-school migrant children enter age-appropriate grades.",
      challenge: "Migrant children who miss early schooling are often permanently excluded by rigid grade systems.",
      idea: "Condense foundational literacy and numeracy into a stigma-free bridge curriculum.",
      tyciaRole: "TYCIA's founding initiative (2010); built the bridge pedagogy, learning centres, and replication playbook.",
      journey: [
        "2010: Launched in Dwarka, New Delhi.",
        "2013–2014: Strengthened under AIF William J. Clinton Fellowship.",
        "2010–2026: 16+ years running, informing 42 replicated bridge schools."
      ],
      model: "Community learning centres offering condensed literacy, numeracy, and mainstream school transition tracking.",
      impact: [
        { metric: "6,000+", label: "Students reached across Delhi & replication sites" },
        { metric: "42", label: "Replicated bridge schools informed by the model" },
        { metric: "16+ Years", label: "Continuous operation since 2010" }
      ],
      partnerships: "American India Foundation (Clinton Fellowship) and Delhi community networks.",
      image: "/assets/img/pathshala-cover.jpg",
      imageAlt: "Mohit Raj and Saanchi Marwaha celebrating with Pathshala students in Delhi",
      externalUrl: "https://www.instagram.com/pathshala.tycia/",
      externalLabel: "Follow @pathshala.tycia on Instagram",
      featuredHome: true
    },
    {
      id: "wings-for-her",
      name: "Wings for HER – STEM",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Delhi",
      year: "2022–Present",
      leaders: "TYCIA Education & Gender Equity Team (launched as Unnati)",
      summary: "Academic mentoring, life skills, and scholarships for girls in Delhi government school STEM streams.",
      challenge: "Girls in Grades 10–12 STEM tracks often lack private tutoring, peer support, and college financing.",
      idea: "Pair targeted STEM prep and mentorship with a Grade 12 tertiary transition scholarship.",
      tyciaRole: "Programme design, school partnerships, mentor coordination, and transition scholarships.",
      journey: [
        "Apr 2022: Launched in Delhi government schools (as Unnati) with 170 girls.",
        "2023–2026: Evolving under Wings for HER – STEM."
      ],
      model: "STEM prep sessions, life-skills workshops, mentorship, and a Grade 12 completion scholarship.",
      impact: [
        { metric: "170+", label: "Female STEM students supported (Grades 10–12)" },
        { metric: "Grades 10–12", label: "Bridge from secondary science to college" }
      ],
      partnerships: "Delhi Government school networks.",
      image: "/assets/img/unnati-1.jpg",
      imageAlt: "Mentor guiding a female STEM student in a Delhi government school classroom",
      externalUrl: "https://tyciafoundation.org/unnati.html",
      externalLabel: "Visit Unnati (Wings for HER) page",
      featuredHome: true
    },
    {
      id: "1000-and-you",
      name: "1000 & You",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Enabled / supported",
      stage: "Concluded / Legacy",
      geography: "Madhya Pradesh",
      year: "2018–2023",
      leaders: "Pramila Chauhan & Tousif Alishah with Korku community educators",
      summary: "Tribal education initiative supporting Korku children through mother-tongue Korku–Hindi bridge learning.",
      challenge: "Korku tribal children face steep language barriers in Hindi-medium schools, driving early dropouts.",
      idea: "Equip Korku educators and build a Korku–Hindi dictionary for accessible foundational learning.",
      tyciaRole: "Backed community educators (incl. Pramila Chauhan), field operations, and learning materials.",
      journey: [
        "2018: Groundwork started with Korku communities in Madhya Pradesh.",
        "2019–2023: Authored Korku–Hindi–Korku dictionary and school mainstreaming drives."
      ],
      model: "Bilingual bridge learning and household outreach to mainstream out-of-school Korku children.",
      impact: [
        { metric: "Korku–Hindi", label: "Bilingual dictionary by Co-Lead Pramila Chauhan" },
        { metric: "Madhya Pradesh", label: "Focused on Korku children & girls' retention" }
      ],
      partnerships: "Korku community leaders in Madhya Pradesh.",
      image: "/assets/img/korku-1.jpg",
      imageAlt: "Children from the Korku community engaged in learning sessions",
      externalUrl: "https://tyciafoundation.org/education.html",
      externalLabel: "View legacy archive on tyciafoundation.org",
      featuredHome: false
    },
    {
      id: "sage-school",
      name: "SAGE School",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Current Portfolio",
      leaders: "SAGE School Leadership Team",
      summary: "Contextualised school initiative within TYCIA's Reimagining Education portfolio.",
      challenge: "Conventional schooling rarely adapts pedagogy to local learners' realities.",
      idea: "Build a learner-centred school model anchored in community context.",
      tyciaRole: "Institutional incubation, model shaping, and ecosystem support.",
      journey: [
        "Included in TYCIA's 2026 Portfolio Taxonomy under Reimagining Education."
      ],
      model: "Contextualised school model; verified metrics and external links under team mapping.",
      impact: [
        { metric: "Portfolio", label: "Part of TYCIA's 5-initiative Education cluster" }
      ],
      partnerships: "Education partners (mapping in progress).",
      image: "/assets/img/story-hero.jpg",
      imageAlt: "Students reading notebooks together in a community learning space",
      externalUrl: "https://tyciafoundation.org/education.html",
      externalLabel: "Explore Education portfolio",
      featuredHome: false
    },
    {
      id: "apv",
      name: "APV",
      theme: "education",
      themeLabel: "Reimagining Education",
      relationship: "Partnered / implemented",
      stage: "Concluded / Legacy",
      geography: "Uttarakhand",
      year: "2020–2021",
      leaders: "APV School Educators & TYCIA Education Team",
      summary: "Rural Uttarakhand partnership installing 7 smart classrooms and training teachers (Digital Mountains).",
      challenge: "Mountain schools faced pandemic learning loss and scarce access to digital tools.",
      idea: "Equip APV School with smart classroom hardware and hands-on teacher training.",
      tyciaRole: "Installed 7 smart classrooms and trained 7 teachers via Project Digital Mountains (2020–2021).",
      journey: [
        "Jan 2020: Digital Mountains partnership launched with APV School.",
        "Dec 2021: Equipped 7 classrooms with smart boards, laptops, and tablets."
      ],
      model: "School digital infrastructure, teacher training, and student research projects.",
      impact: [
        { metric: "80+ Students", label: "Rural Uttarakhand learners reached (2020–21)" },
        { metric: "7 Classrooms", label: "Smart classrooms equipped & 7 teachers trained" }
      ],
      partnerships: "APV School, Uttarakhand.",
      image: "/assets/img/digital-mount-1.jpg",
      imageAlt: "Students using smart classroom technology in rural Uttarakhand",
      externalUrl: "https://tyciafoundation.org/digital-mount.html",
      externalLabel: "Visit Digital Mountains page",
      featuredHome: false
    },
    {
      id: "leadership-collective",
      name: "Leadership Collective",
      theme: "youth",
      themeLabel: "Reimagining Youth Leadership",
      relationship: "Partnered / implemented",
      stage: "Alumni / Independent",
      geography: "Delhi",
      year: "Cross-Regional",
      leaders: "TYCIA Youth Leadership Team & Cohort Alumni",
      summary: "Leadership programme hosted in India for minority youth from nine countries.",
      challenge: "Minority youth changemakers often lack cross-border peer networks and leadership training.",
      idea: "Convene diverse cohorts in India for intensive leadership, dialogue, and civic action.",
      tyciaRole: "Programme hosting, facilitation, and alumni solidarity (incl. displaced Afghan alumni).",
      journey: [
        "Hosted cross-regional minority youth cohorts from 9 countries in India.",
        "Supported alumni solidarity during crises, including displaced Afghan fellows."
      ],
      model: "Residential leadership cohorts, peer exchange, and alumni solidarity network.",
      impact: [
        { metric: "9 Countries", label: "Minority youth leaders convened in India" },
        { metric: "Alumni Network", label: "Ongoing solidarity across regional alumni" }
      ],
      partnerships: "Regional youth and fellowship partners.",
      image: "/assets/img/youth-1.jpg",
      imageAlt: "Youth leaders engaged in collaborative workshop dialogue",
      externalUrl: "https://tyciafoundation.org/youth-leadership.html",
      externalLabel: "View youth leadership archive",
      featuredHome: true
    },
    {
      id: "pagdandi-yatra",
      name: "Pagdandi Yatra",
      theme: "youth",
      themeLabel: "Reimagining Youth Leadership",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Madhya Pradesh",
      year: "Ongoing Review",
      leaders: "TYCIA Youth & Tribal Immersion Facilitators",
      summary: "Self-discovery and rural immersion journey in the Satpura Forest, Madhya Pradesh.",
      challenge: "Emerging young leaders are often disconnected from rural ecosystems and grassroots realities.",
      idea: "Run an experiential forest-immersion yatra learning directly with Satpura communities.",
      tyciaRole: "Designed and facilitated the Satpura immersion curriculum and community host partnerships.",
      journey: [
        "Established in the Satpura Forest alongside TYCIA's tribal community partners."
      ],
      model: "Experiential rural immersion, community dialogue, and reflective leadership practice.",
      impact: [
        { metric: "Satpura Forest", label: "Immersive rural leadership cohorts in MP" }
      ],
      partnerships: "Local Satpura forest communities.",
      image: "/assets/img/pagdandi-1.jpg",
      imageAlt: "Youth participants walking together during Pagdandi Yatra in Satpura Forest",
      externalUrl: "https://tyciafoundation.org/youth-leadership.html",
      externalLabel: "View youth leadership archive",
      featuredHome: false
    },
    {
      id: "kunji",
      name: "Kunji",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Founded by TYCIA",
      stage: "Strengthening",
      geography: "Delhi",
      year: "Post-Release Support",
      leaders: "TYCIA Criminal Justice Team & Reintegration Counsellors",
      summary: "Helpline connecting recently released inmates to housing, legal, ID, and livelihood support.",
      challenge: "The days right after prison release carry the highest risk of homelessness and re-offending.",
      idea: "Operate a dedicated helpline linking released individuals to verified support networks.",
      tyciaRole: "Designed, staffed, and maintained the hotline and referral directory.",
      journey: [
        "Launched alongside Project Second Chance across Delhi NCR to bridge post-release isolation."
      ],
      model: "Telephonic helpline and referral network across legal aid, IDs, shelter, and jobs.",
      impact: [
        { metric: "Delhi NCR", label: "Post-release rehabilitation helpline & referral bridge" }
      ],
      partnerships: "Prison welfare officers and civil society partners.",
      image: "/assets/img/prison-school.jpg",
      imageAlt: "Prison rehabilitation and education support session",
      externalUrl: "https://tyciafoundation.org/criminal-justice.html",
      externalLabel: "View Criminal Justice archive",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "blps",
      name: "Better Life Prison School (BLPS)",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Co-created",
      stage: "Scaling",
      geography: "Delhi",
      year: "2017–Present",
      leaders: "TYCIA & Project Second Chance Educators (incl. Gauri Sharma & Eleena George)",
      summary: "Literacy and academic learning centres inside prisons in Delhi (Tihar Jail No. 5) and Gurugram.",
      challenge: "Inmates often lack basic literacy or school certificates needed to rebuild life after release.",
      idea: "Build dignified, peer-assisted prison classrooms tailored to incarcerated learners.",
      tyciaRole: "Curriculum design, educator deployment, classroom operations, and prison coordination.",
      journey: [
        "Established inside Tihar Jail (incl. Jail No. 5) and Gurugram correctional facilities."
      ],
      model: "In-prison classrooms delivering literacy, open-schooling exam prep, and life skills.",
      impact: [
        { metric: "Delhi & Gurugram", label: "Active prison classrooms incl. Tihar Jail No. 5" }
      ],
      partnerships: "Delhi Prisons (Tihar) and Haryana Prisons (Gurugram).",
      image: "/assets/img/prison-school.jpg",
      imageAlt: "Classroom session inside Better Life Prison School",
      externalUrl: "https://www.projectsecondchance.in/",
      externalLabel: "Explore via Project Second Chance",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "project-rihai",
      name: "Project Rihai",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Strengthening",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Project Second Chance Fellows & Legal Aid Team",
      summary: "Bail, legal-aid, and release facilitation within the Project Second Chance ecosystem.",
      challenge: "Thousands of undertrial prisoners remain jailed solely because they cannot navigate bail.",
      idea: "Connect undertrials and families with structured legal aid and release pathways.",
      tyciaRole: "Incubated inside the Second Chance portfolio with institutional and systems support.",
      journey: [
        "Integrated within Project Second Chance's prison-reform ecosystem."
      ],
      model: "Legal empowerment, family liaison, and bail/release coordination.",
      impact: [
        { metric: "Legal Aid", label: "Part of Second Chance's 11,500+ justice reach" }
      ],
      partnerships: "Project Second Chance network and legal aid practitioners.",
      image: "/assets/img/Rihai.png",
      imageAlt: "Illustration of hands in handcuffs linked by Bail Bond for Project Rihai",
      imageFit: "contain",
      externalUrl: "https://www.rihaai.org/",
      externalLabel: "Visit rihaai.org",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "alt",
      name: "ALT",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Criminal Justice Innovators (TYCIA Portfolio)",
      summary: "Alternative justice and restorative reform pilot within TYCIA's Criminal Justice portfolio.",
      challenge: "Conventional correctional systems rarely test alternative restorative pathways.",
      idea: "Incubate practical prison-reform pilots led by practitioners close to the system.",
      tyciaRole: "Incubation, institutional anchor, and ecosystem mentoring.",
      journey: [
        "Mapped under prison reform initiatives in TYCIA's 2026 Portfolio Taxonomy."
      ],
      model: "Targeted justice-system pilot integrated with TYCIA's criminal justice ecosystem.",
      impact: [
        { metric: "Justice Cluster", label: "Part of TYCIA's 7-initiative Justice portfolio" }
      ],
      partnerships: "Project Second Chance ecosystem.",
      image: "/assets/img/second-chance-cover.jpg",
      imageAlt: "Criminal justice reform environment",
      externalUrl: "https://tyciafoundation.org/criminal-justice.html",
      externalLabel: "Explore Criminal Justice hub",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "eco-reform",
      name: "Eco Reform",
      theme: "criminal-justice",
      themeLabel: "Reimagining Criminal Justice",
      relationship: "Incubated / accelerated",
      stage: "Seeded / Launched",
      geography: "North India",
      year: "Criminal Justice Ecosystem",
      leaders: "Criminal Justice & Sustainability Practitioners",
      summary: "Environmental and green-skills reform pilot within TYCIA's prison-reform ecosystem.",
      challenge: "Incarcerated people have little exposure to green livelihoods inside correctional settings.",
      idea: "Pair prison rehabilitation with ecological practice and sustainable skill building.",
      tyciaRole: "Incubation support and prison-system integration under Criminal Justice.",
      journey: [
        "Mapped under prison reform initiatives in TYCIA's 2026 Portfolio Taxonomy."
      ],
      model: "Prison-based ecological and rehabilitation intervention.",
      impact: [
        { metric: "Justice Cluster", label: "Part of TYCIA's prison-reform innovation pipeline" }
      ],
      partnerships: "Project Second Chance ecosystem.",
      image: "/assets/img/ecoreform.png",
      imageAlt: "Eco-Reform infographic map of Indian prisons under climate pressure",
      imageFit: "contain",
      externalUrl: "https://www.ecorform.org/",
      externalLabel: "Visit ecorform.org",
      featuredHome: false,
      cjPrimary: false
    },
    {
      id: "social-farm",
      name: "Social Farm",
      theme: "legacy",
      themeLabel: "Legacy & Institutional Learnings",
      relationship: "Legacy / concluded",
      stage: "Concluded / Legacy",
      geography: "Madhya Pradesh",
      year: "2015 (Concluded)",
      leaders: "Mohit Raj & Korku Tribal Farmers Collective",
      summary: "Collective farming venture with 400+ Korku farmers—concluded after climate-induced crop failure.",
      challenge: "Small Korku farmers in Satpura were excluded from fair markets and forced into distress sales.",
      idea: "Combine collective farming and transport with pre-arranged contract buyers.",
      tyciaRole: "Founded and piloted the collective market model, organising transport and buyer contracts.",
      journey: [
        "2015: Launched in Satpura with 400+ Korku farmers.",
        "Sold 1M+ kg of onions collectively, raising incomes by 30%+.",
        "Concluded after severe crop failure—shaping our climate-resilient livelihood focus."
      ],
      model: "Collective agricultural aggregation; preserved transparently as a climate-risk learning.",
      impact: [
        { metric: "1M+ kg", label: "Onions collectively sold (2015)" },
        { metric: "+30%", label: "Income rise before climate crop failure" },
        { metric: "400+ Farmers", label: "Korku households engaged in Satpura, MP" }
      ],
      partnerships: "Korku farmer collectives and agricultural buyers.",
      image: "/assets/img/social-farm-cover.png",
      imageAlt: "Agricultural fieldwork in the Satpura forests, Madhya Pradesh",
      externalUrl: "https://tyciafoundation.org/livelihoods.html",
      externalLabel: "Visit Livelihoods archive",
      featuredHome: false
    },
    {
      id: "disaster-relief",
      name: "COVID-19 & Disaster Relief Collection",
      theme: "legacy",
      themeLabel: "Legacy & Institutional Learnings",
      relationship: "Legacy / concluded",
      stage: "Concluded / Legacy",
      geography: "Delhi",
      year: "2015 / 2020–21 / 2023",
      leaders: "TYCIA Frontline & Crisis Response Teams",
      summary: "Legacy archive of 11 COVID-19 interventions plus Nepal (2015) and Turkey–Syria (2023) earthquake relief.",
      challenge: "Pandemic waves and major earthquakes required rapid grassroots logistics for oxygen, food, and recovery.",
      idea: "Mobilise local transport, medical oxygen, ration kits, and vendor recovery.",
      tyciaRole: "Delivered 11 COVID-19 initiatives across Delhi, rural India, and Srinagar, plus Nepal and Turkey–Syria missions.",
      journey: [
        "2015: 3-month Nepal Earthquake relief and rehabilitation.",
        "2020–2021: Delivered Oxygen Connect, Vaccine Express, Auto Ambulance, Samarth & Saksham.",
        "2023: 2-month humanitarian mission at the Turkey–Syria border."
      ],
      model: "Rapid emergency deployment and post-crisis livelihood recovery; archived as a legacy collection.",
      impact: [
        { metric: "11", label: "COVID-19 response initiatives (2020–21)" },
        { metric: "2 Earthquakes", label: "Nepal (2015) & Turkey–Syria (2023) missions" }
      ],
      partnerships: "ATE Chandra Foundation / The Better India, hospitals, Sahayeta Nepal.",
      image: "/assets/img/livelihood-1.jpg",
      imageAlt: "Community relief and livelihood recovery outreach",
      externalUrl: "https://tyciafoundation.org/disaster-releif.html",
      externalLabel: "View legacy crisis archive",
      featuredHome: false
    },
    {
      id: "fundable",
      name: "Fundable Inc. (US 501(c)(3))",
      theme: "legacy",
      themeLabel: "Ecosystem & Sister Platform",
      relationship: "Alumni / independent",
      stage: "Independent / Alumni",
      geography: "US–India",
      year: "2022–Present",
      leaders: "Tabish Bilal, Lindsay Saligman & Mohit Raj (Co-Founders)",
      summary: "Independent US 501(c)(3) trust-based platform enabling direct peer-to-peer giving.",
      challenge: "International philanthropy often loses funds in intermediaries and overlooks grassroots leaders.",
      idea: "Build a tech-enabled trust platform for direct, transparent cross-border giving.",
      tyciaRole: "Co-founded by TYCIA co-founder and alumni; operates as an independent sister platform.",
      journey: [
        "2022: Co-founded as a US 501(c)(3) nonprofit platform.",
        "2023–2026: Reached 4,000+ individuals and families."
      ],
      model: "Direct peer-to-peer transfers backed by relational verification.",
      impact: [
        { metric: "4,000+", label: "Individuals & families reached (since 2022)" },
        { metric: "US 501(c)(3)", label: "Independent cross-border giving platform" }
      ],
      partnerships: "Indiaspora Abu Dhabi and global diaspora giving networks.",
      image: "/assets/img/fundable-cover.jpg",
      imageAlt: "Girls smiling outside a village home in rural India (Ambada village story)",
      externalUrl: "https://www.fundableusa.org/",
      externalLabel: "Visit fundableusa.org",
      featuredHome: false
    }
  ],

  incubationStages: [
    {
      num: "01",
      title: "Discover",
      subtitle: "Identify proximate leaders & community assets",
      what: "We back people embedded in the challenge—former prisoners, rural youth, Korku educators, and border-village women—with lived insight rather than pitch decks.",
      examples: "Partnering with Korku leader Pramila Chauhan; backing youth along North Kashmir's Line of Control."
    },
    {
      num: "02",
      title: "Listen & co-design",
      subtitle: "Validate the problem & build trust",
      what: "Before writing a plan, we listen on the ground, run diagnostics, and validate what communities actually want changed.",
      examples: "Studying 300 incarcerated men before Project Unlearn; spending months in Kupwara before Project Jazba."
    },
    {
      num: "03",
      title: "Shape the model",
      subtitle: "Define theory of change & delivery logic",
      what: "With the founding leader, we turn lived insight into a clear operating model, curriculum, governance, and unit economics.",
      examples: "Structuring Jazba's 3-stage enterprise path; authoring Unlearn's 45-hour curriculum and Pathshala's bridge syllabus."
    },
    {
      num: "04",
      title: "Launch & resource",
      subtitle: "Provide catalytic capital & institutional backing",
      what: "TYCIA provides stage-zero capital, legal hosting, and core team support so leaders can test safely before institutional grants.",
      examples: "Deploying seed capital to 200+ Kashmir enterprises; incubating Better Life Prison School in Tihar Jail."
    },
    {
      num: "05",
      title: "Strengthen",
      subtitle: "Build leadership, finance, M&E & systems",
      what: "As pilots mature, we strengthen finance, compliance, people & culture, causal M&E, and communications.",
      examples: "Applying J-PAL/CLEAR evaluation principles; building legal-aid and helpline protocols for Second Chance and Kunji."
    },
    {
      num: "06",
      title: "Connect & scale",
      subtitle: "Facilitate government, markets & networks",
      what: "We open doors to state departments, funders, buyers, and fellowships so proven models replicate or shape public systems.",
      examples: "Co-building Second Chance with ex-DG Delhi Prisons Sudhir Yadav, IPS; scaling Pathshala to 42 sites."
    },
    {
      num: "07",
      title: "Transition & learn",
      subtitle: "Support autonomy & document honest learnings",
      what: "We support independent spin-offs and alumni leadership—and when an experiment ends, we document the lesson openly.",
      examples: "Alumni launching Fundable Inc. (US 501(c)(3)); documenting Social Farm's crop failure to improve rural risk design."
    }
  ],

  supportMenu: [
    { name: "Seed Support", desc: "Catalytic early-stage capital so proximate leaders can test ideas without bureaucratic barriers." },
    { name: "Incubation & Mentoring", desc: "Hands-on strategic accompaniment from co-founders and practitioners from idea to traction." },
    { name: "Programme Design", desc: "Co-creating curricula, diagnostics, and delivery models rooted in empirical social science." },
    { name: "Organisational Development", desc: "Structuring teams, governance rhythms, and playbooks that scale sustainably." },
    { name: "Finance & Compliance", desc: "Fiscal hosting, budgeting, statutory compliance, and donor reporting during early growth." },
    { name: "People & Culture", desc: "Recruiting field-embedded teams and growing alumni into senior organisational roles." },
    { name: "M&E and Learning", desc: "Context-bound indicators, causal reasoning, and honest documentation of wins and setbacks." },
    { name: "Partnerships & Resource Mobilisation", desc: "Connecting leaders to governments, CSR partners, diaspora donors, and fellowships." },
    { name: "Communications & Visibility", desc: "Consent-led photography, case studies, microsites, and global speaking platforms." }
  ],

  people: {
    changemakers: [
      {
        name: "Saanchi Marwaha",
        role: "Trustee",
        bio: "Trustee · Senior Leadership at TYCIA Foundation.",
        image: "/assets/img/saanchi-team.webp",
        imagePosition: "center 10%",
        category: "Senior Leadership",
        linkedin: "https://www.linkedin.com/in/saanchi-x-3b8190121/"
      },
      {
        name: "Mohit Raj",
        role: "Trustee",
        bio: "Trustee · Senior Leadership at TYCIA Foundation.",
        image: "/assets/img/mohit-team.webp",
        imagePosition: "center 10%",
        category: "Senior Leadership",
        linkedin: "https://www.linkedin.com/in/mohitraj99/"
      },
      {
        name: "Tabish Bilal",
        role: "CEO",
        bio: "CEO · Senior Leadership at TYCIA Foundation.",
        image: "/assets/img/tabish-team.webp",
        imagePosition: "center 10%",
        category: "Senior Leadership",
        linkedin: "https://www.linkedin.com/in/tabishbilal1991/"
      },
      {
        name: "Eleena George",
        role: "Director",
        bio: "Director · Senior Leadership at TYCIA Foundation.",
        image: "/assets/img/eleena-george.jpg",
        imagePosition: "center 38%",
        category: "Senior Leadership",
        linkedin: "https://www.linkedin.com/in/eleena-george-763567148/"
      },
      {
        name: "Isha Jauhar",
        role: "Program Lead",
        bio: "Program Lead · Jazba and Pathshala at TYCIA Foundation.",
        image: "/assets/img/isha-jauhar.jpg",
        imagePosition: "center 32%",
        category: "Jazba and Pathshala",
        linkedin: "https://www.linkedin.com/in/isha-jauhar-b38b32213/"
      },
      {
        name: "Shubhra Aswal",
        role: "Program Lead",
        bio: "Program Lead · Project Second Chance - ALT at TYCIA Foundation.",
        image: "/assets/img/shubhra-aswal.jpg",
        imagePosition: "center 24%",
        category: "Project Second Chance - ALT",
        linkedin: "https://www.linkedin.com/in/shubhra-aswal-0a757114b/"
      },
      {
        name: "Pranay Das",
        role: "People and Culture Lead",
        bio: "People and Culture Lead · People and Culture Team at TYCIA Foundation.",
        image: "/assets/img/pranay-das.jpg",
        imagePosition: "center 20%",
        category: "People and Culture Team",
        linkedin: "https://www.linkedin.com/in/pranay-d-595993214/"
      },
      {
        name: "Harshit",
        role: "Finance Lead",
        bio: "Finance Lead · Finance Team at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Finance Team",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Harshit%20TYCIA"
      },
      {
        name: "Azad",
        role: "Field Lead",
        bio: "Field Lead · Jazba/Healthcare at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Jazba/Healthcare",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Azad%20TYCIA%20Jazba"
      },
      {
        name: "Azhar",
        role: "Field Associate",
        bio: "Field Associate · Jazba/Healthcare at TYCIA Foundation.",
        image: "/assets/img/azhar.jpg",
        imagePosition: "center 8%",
        category: "Jazba/Healthcare",
        linkedin: "https://www.linkedin.com/in/azharudinspeaks/"
      },
      {
        name: "Mehreen",
        role: "Field Associate",
        bio: "Field Associate · Jazba/Healthcare at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Jazba/Healthcare",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Mehreen%20TYCIA%20Jazba"
      },
      {
        name: "Monica Goyal",
        role: "Centre Head",
        bio: "Centre Head · Pathshala at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Pathshala",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Monica%20Goyal%20TYCIA"
      },
      {
        name: "Sapna",
        role: "Facilitator",
        bio: "Facilitator · Pathshala at TYCIA Foundation.",
        image: "/assets/img/sapna.jpg",
        imagePosition: "center 8%",
        category: "Pathshala",
        linkedin: "https://www.linkedin.com/in/sapna-pandey-a74263218/"
      },
      {
        name: "Shweta Mishra",
        role: "Facilitator",
        bio: "Facilitator · Pathshala at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Pathshala",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Shweta%20Mishra%20TYCIA"
      },
      {
        name: "Usha Bisht",
        role: "Facilitator",
        bio: "Facilitator · Pathshala at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Pathshala",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Usha%20Bisht%20TYCIA"
      },
      {
        name: "Vani Nigam",
        role: "Project Associate",
        bio: "Project Associate · Project Second Chance - ALT at TYCIA Foundation.",
        image: "/assets/img/vani-nigam.jpg",
        imagePosition: "center 38%",
        category: "Project Second Chance - ALT",
        linkedin: "https://www.linkedin.com/in/vani-nigam-9b3852168/"
      },
      {
        name: "Tanishqua",
        role: "Project Associate",
        bio: "Project Associate · Project Second Chance - ALT at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Project Second Chance - ALT",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Tanishqua%20TYCIA"
      },
      {
        name: "Javid Ahmad Lone",
        role: "Driver",
        bio: "Driver · Healthcare at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Healthcare",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Javid%20Ahmad%20Lone%20TYCIA"
      },
      {
        name: "Ishrat Hussain",
        role: "Technician",
        bio: "Technician · Healthcare at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Healthcare",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Ishrat%20Hussain%20TYCIA"
      },
      {
        name: "Zahir",
        role: "Technician",
        bio: "Technician · Healthcare at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Healthcare",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Zahir%20TYCIA"
      },
      {
        name: "Shivani Kumar",
        role: "Project Associate",
        bio: "Project Associate · Project Second Chance at TYCIA Foundation.",
        image: "/assets/img/shivani-kumar.jpg",
        imagePosition: "center 8%",
        category: "Project Second Chance",
        linkedin: "https://www.linkedin.com/in/shivani-kumari-b91bb837b/"
      },
      {
        name: "Lakhan Lal",
        role: "Project Associate",
        bio: "Project Associate · Project Second Chance at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Project Second Chance",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Lakhan%20Lal%20TYCIA"
      },
      {
        name: "Karan Kumar",
        role: "Project Associate",
        bio: "Project Associate · Project Second Chance - Eco-Reform at TYCIA Foundation.",
        image: "/assets/img/karan-kumar.jpg",
        imagePosition: "center 12%",
        category: "Project Second Chance - Eco-Reform",
        linkedin: "https://www.linkedin.com/in/karan-kumar-61746b2b6/"
      },
      {
        name: "Khushbu Kumari",
        role: "Project Coordinator",
        bio: "Project Coordinator · Gender Justice at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "Gender Justice",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Khushbu%20Kumari%20TYCIA"
      },
      {
        name: "Mohan Singh Panwar",
        role: "Project Associate",
        bio: "Project Associate · APV at TYCIA Foundation.",
        image: "/assets/img/avatar-placeholder.svg",
        category: "APV",
        linkedin: "https://www.linkedin.com/search/results/people/?keywords=Mohan%20Singh%20Panwar%20TYCIA"
      },
      {
        name: "Gagandeep Singh",
        role: "Tech Team Lead",
        bio: "Tech Team Lead at TYCIA Tech, leading both the AI and development teams. Drives intelligent workflows and product delivery across TYCIA's digital initiatives.",
        image: "/assets/img/gagandeep-singh.png",
        imagePosition: "center 8%",
        category: "TYCIA Tech",
        linkedin: "https://www.linkedin.com/in/gagandeep1278/"
      },
      {
        name: "Ayush Dixit",
        role: "AI Developer",
        bio: "Handles AI engineering and intelligent automation at TYCIA Tech, building data-driven solutions that support TYCIA Foundation's programs.",
        image: "/assets/img/ayush-dixit.jpg",
        imagePosition: "center 28%",
        category: "TYCIA Tech",
        linkedin: "https://www.linkedin.com/in/ayush-dixit-0b789230b/"
      },
      {
        name: "Krishna Sinha",
        role: "Full-Stack Developer",
        bio: "Full-stack developer at TYCIA Tech, architecting and maintaining both backend APIs and frontend web applications across TYCIA's platforms.",
        image: "/assets/img/krishna-sinha.jpg",
        imagePosition: "center 28%",
        category: "TYCIA Tech",
        linkedin: "https://www.linkedin.com/in/krishna-sinha-86097330a/"
      }
    ],
    team: [
      { name: "Gauri Sharma", role: "Lead, Criminal Justice", bio: "MSW (TISS) & PhD (DU); leads curriculum and incarcerated youth programmes.", status: "Verify 2026 role", image: "/assets/img/gauri-team.webp" },
      { name: "Eleena George", role: "Lead, Criminal Justice", bio: "Sociology (AUD); leads contextualised education inside Delhi NCR prisons.", status: "Verify 2026 role", image: "/assets/img/eleena-george.jpg", linkedin: "https://www.linkedin.com/in/eleena-george-763567148/" },
      { name: "Prakash Raikwar", role: "Lead, Community Initiatives", bio: "Leads urban migrant youth, health, sanitation, and street-theatre outreach in Delhi.", status: "Verify 2026 role", image: "/assets/img/prakash-team.webp", linkedin: "https://in.linkedin.com/in/prakash-raikwar-44a5aa389" },
      { name: "Tousif Alishah", role: "Lead, Tribal Rights", bio: "Joined 2018; leads Korku education and tribal livelihoods in Madhya Pradesh.", status: "Verify 2026 role", image: "/assets/img/tousif-team.webp", linkedin: "https://in.linkedin.com/in/tousif-ali-shah-7b5712184" },
      { name: "Richa Sundra", role: "Lead, Livelihoods", bio: "8+ years incubating sustainable livelihood and health projects for young women.", status: "Verify 2026 role", image: "/assets/img/richa-team.webp", linkedin: "https://www.linkedin.com/in/richa-sundra-0472a5167/" },
      { name: "Rayan Mehta", role: "Lead, Ground Reporting & Communications", bio: "Journalism (Osmania); documents community response and field stories.", status: "Verify 2026 role", image: "/assets/img/rayan-team.webp", linkedin: "https://in.linkedin.com/in/rayanmehta" },
      { name: "Vishwas Bhutani", role: "Finance, Admin & HR", bio: "Commerce graduate (DU) supporting organisational finance and operations.", status: "Verify 2026 role", image: "/assets/img/vishwas-team.webp", linkedin: "https://www.linkedin.com/in/vishwas-bhutani-106453136/" },
      { name: "Navdha Mehra", role: "Admin, Finance & HR", bio: "Economics postgraduate supporting HR systems and financial administration.", status: "Verify 2026 role", image: "/assets/img/navdha-team.webp", linkedin: "https://in.linkedin.com/in/navdha-mehra-53ba841b9" }
    ],
    advisorsAlumni: [
      { name: "Sudhir Yadav, IPS (Retd.)", role: "Co-Founder, Project Second Chance", bio: "Former DG of Delhi Prisons; co-founded Project Second Chance in 2017 to institutionalise prison reform.", image: "/assets/img/sudhir-yadav.jpg" },
      { name: "Tabish Bilal", role: "Co-Founder, Fundable Inc. | TYCIA Alumni Lead", bio: "Led Criminal Justice & Youth Education at TYCIA before co-founding Fundable Inc. in 2022.", image: "/assets/img/tabish-team.webp", linkedin: "https://www.linkedin.com/in/tabishbilal1991/" },
      { name: "Lindsay Saligman", role: "Co-Founder, Fundable Inc. | Drafting & Reporting", bio: "US-trained legal practitioner; supported TYCIA drafting before co-founding Fundable Inc. in 2022.", image: "/assets/img/lindsay-team.webp", linkedin: "https://www.linkedin.com/in/lindsay-saligman-15b663b8/" },
      { name: "Global Advisory Engagements", role: "Ecosystem Stewardship (Mohit Raj)", bio: "Advisor to AIF Banyan Impact Fellowship, GivFunds Singapore, and 360Plus Foundation USA.", image: "/assets/img/mohit-team.webp", linkedin: "https://www.linkedin.com/in/mohitraj99" }
    ]
  },

  insights: [
    {
      id: "decentralising-philanthropy",
      type: "Essays & Publications",
      title: "Democratising and Decentralising Philanthropy in India",
      author: "Mohit Raj",
      date: "Thought Leadership • 3 min read",
      geography: "India & Diaspora",
      tag: "Trust-Based Philanthropy",
      summary: "Why ~70% of international funding concentrates in three metros—and how trust-based giving can reach grassroots leaders.",
      body: [
        "Nearly 70% of international donor funding in India flows to organisations in Delhi, Mumbai, and Bengaluru (Dalberg), while less than 10% of Indian foundation funds directly target marginalised communities (CSIP).",
        "Closing this familiarity gap requires six commitments: spotlighting grassroots leaders, local storytelling, transparent metrics, multi-year core funding, linguistic sensitivity, and direct diaspora engagement."
      ]
    },
    {
      id: "climate-extreme-poverty",
      type: "Essays & Publications",
      title: "Centering Extreme Poverty in Data-Driven Climate Solutions",
      author: "Mohit Raj",
      date: "Thought Leadership • 3 min read",
      geography: "Global South / Rural India",
      tag: "Climate & Livelihoods",
      summary: "With 80%+ of the extreme poor in climate-hazard regions, climate action must focus on local adaptation and resilient livelihoods.",
      body: [
        "Over 80% of the world's extreme poor live in climate-hazard regions, and climate shocks could push 100M more into poverty by 2030 (World Bank).",
        "Drawing on grassroots precedents and our own lessons from Social Farm in Madhya Pradesh, durable climate resilience pairs local adaptation with risk-buffered rural livelihoods."
      ]
    },
    {
      id: "noor-ayesha-story",
      type: "Leader Stories",
      title: "Noor Ayesha: Navigating STEM in Delhi Government Schools",
      author: "Wings for HER – STEM (Unnati)",
      date: "Field Story",
      geography: "Shaheen Bagh, Delhi",
      tag: "Reimagining Education",
      summary: "A 17-year-old student pursuing Physics, Chemistry, and Maths overcomes classroom gender skew through peer STEM mentorship.",
      body: [
        "Noor Ayesha, 17, chose the PCM science track in a Delhi government school despite male-dominated classrooms and no access to private coaching.",
        "Through Wings for HER – STEM (launched as Unnati), targeted subject prep, stress-management workshops, and mentorship helped her build confidence toward her IIT goal."
      ]
    },
    {
      id: "disha-story",
      type: "Leader Stories",
      title: "Disha: Rebuilding Voice After 16 Months of Pandemic School Loss",
      author: "Digital Mountains / APV Partnership",
      date: "Case Story",
      geography: "Rural Uttarakhand",
      tag: "Reimagining Education",
      summary: "How guided digital research in a rural Uttarakhand smart classroom helped a quiet student present at assembly with confidence.",
      body: [
        "After 16 months of pandemic school closures, Disha—a student at APV School in rural Uttarakhand—had grown withdrawn as her fluency declined.",
        "Using Digital Mountains smart boards to research independently, she prepared and delivered a morning-assembly presentation on Picasso with newfound poise."
      ]
    },
    {
      id: "social-farm-learning",
      type: "Case Studies",
      title: "What Social Farm Taught Us About Climate Risk in Rural Markets",
      author: "TYCIA Learning Brief",
      date: "Case Study • 2015–Present",
      geography: "Satpura Forests, MP",
      tag: "Legacy / Institutional Learning",
      summary: "Why lifting tribal farmer incomes by 30%+ wasn't enough without designing rural models for climate risk.",
      body: [
        "In 2015, Social Farm united 400+ Korku tribal farmers in Madhya Pradesh to collectively sell 1M+ kg of onions—lifting incomes by over 30%.",
        "When severe climate-induced crop failure wiped out harvests, we closed the venture and carried forward a core lesson: rural livelihoods must be built for ecological volatility."
      ]
    },
    {
      id: "tedx-talks",
      type: "Media & Talks",
      title: "Public Speaking: TEDx Gateway 2023, IIT Mumbai, LBSIM & Indiaspora",
      author: "Mohit Raj & TYCIA Leadership",
      date: "Public Forums • 2022–2024",
      geography: "Mumbai, Delhi, Abu Dhabi",
      tag: "Thought Leadership",
      summary: "Sharing trust-based philanthropy, lived-experience prison reform, and proximate leadership on global stages.",
      body: [
        "TYCIA's model has been featured at TEDx Gateway 2023, TEDx IIT Mumbai, TEDx LBSIM Delhi, and Indiaspora Abu Dhabi (with Fundable Inc.).",
        "Across policy and academic forums, TYCIA advocates shifting institutional power toward leaders closest to inequality."
      ]
    }
  ]
};
