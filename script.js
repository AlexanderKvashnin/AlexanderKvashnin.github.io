console.log('JS LOADED v11');

function localizedField(group, id, key, fallback = '') {
  return window.IOCD_I18N?.field(group, id, key, fallback) ?? fallback;
}

function localizedText(key, fallback = '') {
  return window.IOCD_I18N?.text(key, fallback) ?? fallback;
}

function refreshLocalizedSections() {
  const modal = document.getElementById('teamModal');
  const openMemberId = modal?.getAttribute('data-member-id');
  const shouldRefreshModal = modal?.getAttribute('aria-hidden') === 'false' && openMemberId;
  initializeTeam();
  initializeProjects();
  initializeCollaborators();
  initializeVideos();
  initializeReviews();
  if (publicationCatalog) renderPublications();
  initializeResources();
  refreshHeroProjectShowcase();
  window.IOCD_I18N?.applyStatic();
  updateLanguageControls();
  if (shouldRefreshModal) {
    const member = teamData.find(item => String(item.id) === String(openMemberId));
    if (member) openTeamModal(member);
  }
}

function updateLanguageControls() {
  const language = window.IOCD_I18N?.language || 'en';
  document.querySelectorAll('.language-option').forEach(button => {
    const isActive = button.dataset.language === language;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function initializeLanguageControls() {
  document.querySelectorAll('.language-option').forEach(button => {
    button.addEventListener('click', () => {
      window.IOCD_I18N?.setLanguage(button.dataset.language);
    });
  });

  window.IOCD_I18N?.subscribe(() => refreshLocalizedSections());
  window.IOCD_I18N?.applyStatic();
  updateLanguageControls();
}

// ===== TAB SWITCHING FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeLanguageControls();
    initializeHeroProjectShowcase();
    refreshLocalizedSections();
    const copyrightYear = document.getElementById('copyright-year');
    if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();
     const activeTab = document.querySelector('.tab-link.active')?.getAttribute('data-tab');
  if (activeTab === 'courses' && !coursesInitialized) {
    initializeCourses();
    coursesInitialized = true;
  }
});

let coursesInitialized = false;

function initializeTabs() {
  const tabLinks = [...document.querySelectorAll('.tab-link')];
  const tabContents = [...document.querySelectorAll('.tab-content')];

  function activateTab(tab, { updateHistory = false, focusTab = false } = {}) {
    const tabId = tab.getAttribute('data-tab');
    const target = document.getElementById(tabId);
    if (!target) return;

    tabLinks.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    tabContents.forEach(c => {
      if (c !== target) c.querySelectorAll('video').forEach(video => video.pause());
      c.classList.remove('active');
      c.setAttribute('aria-hidden', 'true');
    });

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    tab.setAttribute('tabindex', '0');
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');

    if (updateHistory && window.location.hash !== `#${tabId}`) {
      window.history.pushState({ tab: tabId }, '', `#${tabId}`);
    }

    if (focusTab) tab.focus();

    if (tabId === 'publications') loadPublications();

    if (tabId === 'courses' && !coursesInitialized) {
      initializeCourses();
      coursesInitialized = true;
    }
  }

  tabLinks.forEach(tab => {
    const tabId = tab.dataset.tab;
    const panel = document.getElementById(tabId);
    tab.id = `tab-${tabId}`;
    if (panel) {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
    }

    tab.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab(tab, { updateHistory: true });
    });

    tab.addEventListener('keydown', (e) => {
      const currentIndex = tabLinks.indexOf(tab);
      let nextIndex = null;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (currentIndex + 1) % tabLinks.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (currentIndex - 1 + tabLinks.length) % tabLinks.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabLinks.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabLinks[nextIndex], { updateHistory: true, focusTab: true });
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateTab(tab, { updateHistory: true });
      }
    });
  });

  const activateFromLocation = () => {
    const tabId = window.location.hash.slice(1);
    const matchingTab = tabLinks.find(tab => tab.dataset.tab === tabId);
    if (matchingTab) activateTab(matchingTab);
  };

  activateFromLocation();
  window.addEventListener('popstate', activateFromLocation);
  window.addEventListener('hashchange', activateFromLocation);
}

// ===== REVIEWS DATA =====
const reviewsData = [
    {
        year: "2026",
        title: "Carbon Nitride Polymorphs: Materials of the Future",
        journal: "Russian Chemical Reviews, 95 (10), RCR5243",
        authors: "A.V. Khlyustova, X. Xiong, V.D. Aisina, N.A. Sirotkin, A.D. Radina, A.G. Kvashnin, K. Lv, A.V. Agafonov",
        abstract: "Carbon nitride polymorphs offer a wide range of structures and properties, from layered graphitic carbon nitride to dense three-dimensional phases with promising mechanical and electronic characteristics. This review critically examines the structure, synthesis methods, product yields, and particle morphology of both dense and layered polymorphs. It traces the evolution of approaches to preparing dense carbon nitrides and assesses theoretical studies of their electronic band structures. Bringing together fragmented findings on C3N4 polymorphs, the review discusses how synthesis conditions influence structure and morphology, and considers potential applications in wear-resistant coatings, photocatalysis, optoelectronics, and sensor technology.",
        image: "assets/review/stylized/carbon-nitride-polymorphs.webp",
        journalUrl: "https://www.russchemrev.org/RCR5243",
        pdfUrl: "assets/review/2026_RCR5243.pdf"
    },
       {
        year: "2026",
        title: "Recent Advances, Challenges and Future Perspectives of Polycyclic Aromatic Hydrocarbons as Materials for Metal-Ion Batteries – A Comprehensive Review",
        authors: "I.V. Chepkasov, S.A. Evlashin, A.G. Kvashnin",
        abstract: "Polycyclic aromatic hydrocarbons (PAHs) have become a promising choice for the development of metal-ion batteries due to their exceptional redox properties, versatile molecular structures, and affordability. This comprehensive review summarizes recent advances in the use of PAHs as anode and cathode materials for Li-ion, Na-ion, Al-ion, and dual-ion batteries, highlighting their high specific capacity, long cycle life, and environmental sustainability. It also discusses pre-metallization strategies based on PAH reagents to reduce irreversible ion loss and improve initial Coulombic efficiency. In addition, the review considers the integration of machine learning and high-throughput screening for the optimization of PAH-based materials. Despite major progress, challenges such as low redox activity and solubility remain. Overall, this review provides a roadmap for the further development of PAH-based battery systems for practical energy storage applications.",
        image: "assets/review/stylized/pah-batteries.webp",
        journalUrl: "https://doi.org/10.1016/j.pmatsci.2026.101713 ",
        pdfUrl: "assets/review/2026_JPMS101713.pdf"
    },
    {
        title: "Multilayers Alkali Metal Structures a Way to High Capacity and Fast Charging Carbon-Based Metal-Ion Battery",
        year: "2025",
        authors: "I.V. Chepkasov, A.G. Kvashnin",
        abstract: "Recent experiments have revealed that lithium can form multilayer structures when intercalated in bilayer graphene [Nature 564 (2018) 234], challenging the long-held belief that alkali metals in layered materials are confined to single-layer configurations. This pioneering work initiates a new line of research related to the intercalation of alkali metals in carbon-based materials. The possibility of forming multilayer structures between bilayer graphene not only Li but also Na, K, Rb, Cs is shown. Multilayer Li structures are experimentally observed in atomic channels of modified bulk graphite and soft carbon. Multilayer Na structures in the mesochannels of carbon spheres lead to more stable dendrite-free Na cycling with high rate characteristics. It is possible to create fast-charging batteries based on hard carbon, in which the formation of multilayer Na structures in the pores allows to achieve high charging rates. In this review, the achievements in the formation and diffusion of multilayer structures of alkali metals in carbon-based anode materials for creating high-capacity and fast-charging ion batteries are discussed in detail.",
        image: "assets/review/stylized/alkali-carbon-layers.webp",
        journalUrl: "https://onlinelibrary.wiley.com/doi/10.1002/smll.202508433",
        pdfUrl: "assets/review/2025_small_rev.pdf"
    },
    {
        title: "Structure-Driven Tuning of Catalytic Properties of Core–Shell Nanostructures",
        year: "2024",
        journal: "Nanoscale",
        authors: "I.V. Chepkasov, A.D. Radina, A.G. Kvashnin",
        abstract: "The annual increase in demand for renewable energy is driving the development of catalysis-based technologies that generate, store and convert clean energy by splitting and forming chemical bonds. Thanks to efforts over the last two decades, great progress has been made in the use of core–shell nanostructures to improve the performance of metallic catalysts. The successful preparation and application of a large number of bimetallic core-shell nanocrystals demonstrates the wide range of possibilities they offer and suggests further advances in this field. Here, we have reviewed recent advances in the synthesis and study of core-shell nanostructures that are promising for catalysis. Particular attention has been paid to the structural tuning of the catalytic properties of core-shell nanostructures and to theoretical methods capable of describing their catalytic properties in order to efficiently search for new catalysts with desired properties. We have also identified the most promising areas of research in this field, in terms of experimental and theoretical studies, and in terms of promising materials to be studied.",
        image: "assets/review/stylized/core-shell-catalysis-tuning.webp",
        journalUrl: "https://pubs.rsc.org/en/content/articlelanding/2024/nr/d3nr06194a",
        pdfUrl: "assets/review/2024_nanoscale.pdf"
    },
    {
        title: "High-Temperature Superconductivity in Hydrides",
        year: "2022",
        authors: "I.A. Troyan, D.V. Semenok, A.G. Ivanova, A.G. Kvashnin, D.Zhou, A.V. Sadakov, O.A. Sobolevskiy, V.M. Pudalov, I.S. Lyubutin, A.R. Oganov",
        abstract: "Over the past six years (2015±2021), many superconducting hydrides with critical temperatures Tc up to +15°C, which are currently record high, have been discovered. Now, we can already say that a special field of superconductivity has developed: hydride superconductivity at ultrahigh pressures. For the most part, the properties of superhydrides are well described by the Migdal±Eliashberg theory of strong electron±phonon interactions, especially when the anharmonicity of phonons is taken into account. We investigate the isotope effect, the effect of a magnetic field (up to 60±70 T) on the critical temperature and critical current in the hydride samples, and the dependence of Tc on the pressure and the degree of doping. The divergences between the theory and experiment are of interest, especially in the regions of phase stability and in the behavior of the upper critical magnetic fields at low temperatures. We present a retrospective analysis of data from 2015±2021 and describe promising directions for future research on hydride superconductivity.",
        image: "assets/review/stylized/hydride-superconductivity.webp",
        journalUrl: "https://arxiv.org/abs/2207.07637",
        pdfUrl: "assets/review/2022_review.pdf"
    },
    {
        title: "Computational Discovery of Hard and Superhard Materials",
        year: "2019",
        authors: "A.G. Kvashnin, Z. Allahyari, A.R. Oganov",
        abstract: "Computational materials discovery is a booming field of science, which helps in predicting new unexpected materials with optimal combinations of various physical properties. Going beyond the targeted search for new materials within prespecified systems, the recently developed method, Mendelevian search, allows one to look for materials with the desired properties across the entire Periodic Table, indicating possibly superhard (or other) materials that could be obtained experimentally. From this viewpoint, we discuss the recently developed methods for crystal structure prediction and empirical models of Vickers hardness and fracture toughness that allow fast screening for materials with optimal mechanical properties. We also discuss the results of the computational search for hard and superhard materials obtained in the last few years using these novel approaches and present a “treasure map” of hard and superhard materials, which summarizes known and predicted materials and points to promising future directions of superhard materials discovery",
        image: "assets/review/stylized/hard-materials-discovery.webp",
        journalUrl: "https://pubs.aip.org/aip/jap/article/126/4/040901/1064664/Computational-discovery-of-hard-and-superhard",
        pdfUrl: "assets/review/2019_review.pdf"
    }
];
// ===== REVIEWS FUNCTIONS =====
function initializeReviews() {
    const container = document.querySelector('.reviews-grid');
    if (!container) return;

    container.innerHTML = reviewsData.map((r, index) => `
        <div class="review-card">
            <div class="review-image">
                <img src="${r.image}" alt="${r.title}" loading="lazy" decoding="async" onerror="this.style.display='none'">
            </div>

            <div class="review-info">
                <h2 class="review-title">${r.title}</h2>
                <p class="review-authors"><strong>Authors:</strong> ${r.authors}</p>
                <p class="review-abstract">${r.abstract}</p>

                <div class="review-buttons">
                    <a class="review-btn pdf" href="${r.pdfUrl}" target="_blank" rel="noopener">PDF</a>
                    <a class="review-btn journal" href="${r.journalUrl}" target="_blank" rel="noopener">Journal</a>
                </div>
            </div>
        </div>
    `).join('');
}


// ===== VIDEO DATA =====
const videoData = [
    {
        title: "Science on a New Scale: Infrastructure for Greater Opportunities",
        url: "https://roscongress.ru/sessions/kmu-2026-delovaya-programma-nauka-v-novom-masshtabe-infrastruktura-bolshikh-vozmozhnostey/translation/#",
        description: "Plenary session of the 6th Congress of Young Scientists, featuring Alexander Kvashnin.",
        date: "December 3, 2026",
        source: "Roscongress"
    },
    {
        title: "Structure Determines Properties",
        preview: "assets/videos/structure_and_properties.webp",
        url: "https://vk.ru/wall-220903431_5154",
        description: "Why is the true hardness of diamond still so difficult to measure? In this popular science lecture, Aleksandra Radina explains how materials scientists uncover the hidden properties of materials, why their work resembles detective investigations, how cactus needles inspire laboratory research, and how a Nobel Prize-winning discovery even changed the rules of taxi services. A fascinating look at materials science beyond textbooks and laboratories.",
        duration: "20:28",
        date: "2026",
        source: "VK Video"
    },
     {
        title: "THE PATH OF THE CONQUEROR",
        preview: "assets/videos/Conqueror.webp",
        url: "https://vkvideo.ru/playlist/-229636815_1/video-229636815_456239686?linked=1",
        description: "NEW ISSUE OF THE CONQUEROR'S PATH! Winner of the Sber Prize — about how AI discovers new generation materials",
        duration: "00:32:55",
        date: "December 18, 2025",
        source: "VK Video"
    },
    {
        title: "Cases of application of AI in science",
        preview: "assets/videos/sber.video.webp",
        url: "https://vk.com/video-212217448_456240008",
        description: "29.10 // 16:20 (Moscow time). Cases of AI application in science. Alexander Kvashnin: AI in materials science.",
        duration: "02:00:31",
        date: "October 29, 2025",
        source: "VK Video"
    },
    {
        title: "Alexander Kvashnin about superhard materials",
        preview: "assets/videos/nauka.rf.video.png",
        url: "https://vk.com/video-215364149_456240011",
        description: "Alexander Kvashnin discusses the role of platinum, rhodium and palladium in science and industry.",
        duration: "53:29",
        date: "March 22, 2025",
        source: "VK Video"
    },
    {
        title: "Science for Everyone – Kvashnin episode",
        preview: "assets/videos/nauka.vse.png",
        url: "https://rutube.ru/video/2046a38aa1db5eb4bbb4c765150f9570/",
        description: "Episode about programmable materials and invisibility cloak concepts.",
        duration: "30:59",
        date: "November 05, 2024",
        source: "Rutube"
    },
    {
        title: "The loud voice of Russian Science – Zaryadye",
        preview: "assets/videos/zariadye.webp",
        url: "https://vkvideo.ru/video-152260072_456245412?t=2h9m7s",
        description: "Popular science lecture at Zaryadye.",
        duration: "07:11:21",
        date: "February 08, 2024",
        source: "VK Video"
    },
    {
        title: "Almanac '16 ways to change the world'",
        preview: "assets/videos/16.png",
        url: "https://vkvideo.ru/video-91851618_456239316?t=9m25s",
        description: "Short film about our investigations.",
        duration: "01:39:46",
        date: "February 16, 2024",
        source: "VK Video"
    },
    {
        title: "Aleksandra Radina. Coincidence — the Catalyst of Science.",
        preview: "assets/videos/preview_aleksandra_radina_video.webp",
        url: "https://vkvideo.ru/video-220903431_456239237?list=f45c2b105738f3a17e&t=2m53s",
        description: "A talk by a student of our laboratory about catalyst design.",
        duration: "14:39",
        date: "December 17, 2024",
        source: "VK Video"
    },
    {
        title: "Alexander Kvashnin and Dmitry Kvashnin. Promo, science is for everyone.",
        preview: "assets/videos/AGDG_promo.webp",
        url: "https://vkvideo.ru/video1100113_456239178",
        description: "Promo video within the framework of the Decade of Science and Technology in Russia.",
        duration: "00:20",
        date: "August 19, 2023",
        source: "VK Video"
    }
];


// ===== TEAM DATA =====
const teamData = [
  {
    id: 1,
    name: "Alexander Kvashnin",
    position: "Head of the Lab",
    bio: "Prof. Alexander Kvashnin is a Full Professor at Skoltech and a head of IOCD Lab. Research experience is over 15 years in the field of computational materials science. Focuese on applications of modern methods of computational science and artificial intelligence to complex problems.",
    website: "https://scholar.google.com/citations?user=6x6tbTYAAAAJ&hl=en",
    photo: "assets/team/Kvashnin.webp",
    cv: "assets/cv/Kvashnin.pdf"
  },
  {
    id: 2,
    name: "Ilia Chepkasov",
    position: "Senior Research Scientist",
    bio: "Dr. Chepkasov specializes in computational methods and data analysis. He has published numerous papers in top-tier journals.",
    website: "https://scholar.google.com/citations?user=uld736gAAAAJ&hl=ru",
    photo: "assets/team/Chepkasov.jpg?v=20260921",
    cv: "assets/cv/Chepkasov.pdf" 
  },
  {
    id: 3,
    name: "Viktor S. Baidyshev",
    position: "Research Scientist",
    bio: "Dr. Baidyshev specializes in computational methods and data analysis. He has published numerous papers in top-tier journals.",
    website: "https://scholar.google.com/citations?user=Ludi0DIAAAAJ&hl=ru",
    photo: "assets/team/Baidyshev.jpg",
    photoCrop: { x: 0.109, y: 0.307, size: 0.781 },
    cv: "assets/cv/Baidyshev.pdf" 
  },
  {
    id: 4,
    name: "Faridun Jalolov",
    position: "PhD Student",
    bio: "Faridun Jalolov became a PhD student at the Skolkovo Institute of Science and Technology in 2022. His work focuses on studying the mechanical properties of complex materials using machine-learning-driven methods.",
    website: "https://scholar.google.com/citations?user=a03dBGcAAAAJ&hl=ru",
    photo: "assets/team/Jalolov.jpg",
    photoCrop: { x: 0.03, y: 0.173, size: 0.939 }
  },
  {
    id: 5,
    name: "Michel Lukanov",
    position: "PhD Student",
    bio: "Mikhail Lukanov holds a master's degree in chemistry with a specialization in theoretical and experimental chemistry. His work focuses on quantum-mechanical methods and machine learning for molecular systems.",
    website: "https://scholar.google.com/citations?user=J0-7stAAAAAJ&hl=ru&oi=ru",
    photo: "assets/team/Lukanov.jpg"
  },
  {
    id: 6,
    name: "Khasan Akhmadiev",
    position: "PhD Student",
    bio: "Young scientist focusing on materials design using machine learning and AI; experience with low-dimensional materials (carbon nanotubes, graphene, diamane).",
    website: "https://scholar.google.com/citations?user=NaPKRbwAAAAJ&hl=ru",
    photo: "assets/team/Akhmadiev.jpg",
    photoCrop: { x: 0.211, y: 0.023, size: 0.5 },
    cv: "assets/cv/Akhmadiev.pdf"
  },
  {
    id: 7,
    name: "Aleksandra Radina",
    position: "PhD Student",
    bio: "Studying the catalytic processes, dreams to make a new effective catalyst. Also involved in projects devoted to the studies of the chemical bonding changes in thermoelectrics, phase transitions and properties of the 2D materials.",
    website: "https://scholar.google.com/citations?user=iymrPcMAAAAJ&hl=ru",
    photo: "assets/team/Radina.jpg",
    photoCrop: { x: 0.104, y: 0.182, size: 0.792 },
    cv: "assets/cv/Radina.pdf"
  },
  {
    id: 8,
    name: "Anastasiia Iosimovska",
    position: "PhD Student",
    bio: "Anastasiia is a PhD student at the Skolkovo Institute of Science and Technology. Her research focuses on computational modeling of catalytic nanomaterials. Previous education: BSc at Lomonosov Moscow State University; MSc at the Skolkovo Institute of Science and Technology.",
    website: "https://scholar.google.com/citations?hl=ru&user=Qqe_yZQAAAAJ",
    photo: "assets/team/Iosimovska.jpg",
    photoCrop: { x: -0.075, y: 0, size: 1.15 },
    cv: "assets/cv/Iosimovska.pdf"
  },
  {
    id: 10,
    name: "Daria Fedotova",
    position: "MSc Student",
    bio: "During her Bachelor's studies at Mendeleev University, Daria focused on the surface reconstruction and surface chemistry of (111)-SiC, employing Molecular Dynamics simulations with the USPEX algorithm and DFT calculations. Currently, she is a first-year Master's student in Materials Science at Skoltech.",
    website: "",
    photo: "assets/team/Fedotova.jpg",
    photoCrop: { x: 0.22, y: 0.513, size: 0.563 }
  },
  {
    id: 11,
    name: "Daniil Alekseev",
    position: "MSc Student",
    bio: "Daniil is a 1st year MSc student at Skoltech and '25 BSc MIPT graduate in Applied Maths and Physics. He specializes in atomistic simulations using MD and DFT methods supplement by ML. Has an experience with materials at extreme conditions and carbon allotropes.",
    website: "https://scholar.google.com/citations?user=BPuuytwAAAAJ&hl=ru",
    photo: "assets/team/Alekseev.jpg",
    photoCrop: { x: 0, y: 0.026, size: 1 },
    cv: "assets/cv/Alekseev.pdf"
  },
  {
    id: 12,
    name: "Georgii Bychkov",
    position: "MSc Student",
    bio: "Master’s student in Materials Science at the Skolkovo Institute of Science and Technology. His research lies at the intersection of computational materials science, density functional theory, and machine learning, with a focus on modeling and predicting the catalytic activity of nanomaterials.",
    website: "https://scholar.google.com/citations?user=s81G4eYAAAAJ",
    photo: "assets/team/Bychkov.jpg",
    photoCrop: { x: 0, y: 0.069, size: 1 },
    cv: "assets/cv/Bychkov.pdf"
  },
  {
    id: 9,
    name: "Anna Dorosh",
    position: "MSc Student",
    bio: "Master’s student in Materials Science at the Skolkovo Institute of Science and Technology with a background in biotechnology and data analysis. Her research interests lie at the intersection of artificial intelligence and chemistry, with a particular focus on machine learning applications in catalysis, prediction of chemical properties, and data-driven discovery of new materials.",
    photo: "assets/team/Dorosh.jpg",
    photoCrop: { x: 0, y: 0.049, size: 1 },
    cv: "assets/cv/Dorosh.pdf"
  },
  {
    id: 13,
    name: "Gleb Prishchepchuk",
    position: "MSc Student",
    bio: "Gleb is an MSc student at Skoltech and a '25 BSc MIPT graduate in Applied Maths and Physics. He specializes in non-volatile memory FeRAM and ReRAM and atomistic simulations using MD for modeling ceramics used in biomedicine.",
    photo: "assets/team/Prishchepchuk.png",
    photoCrop: { x: -0.1, y: 0, size: 1.2 },
    cv: "assets/cv/Prishchepchuk.pdf"
  }
];

const alumniData = [
  {
    id: 1,
    name: "Olga Pushkova",
    photo: "assets/team/Pushkova.jpg",
    photoCrop: { x: 0.257, y: 0.052, size: 0.521 }
  }
];

// -----------------------------
// Projects data (updated with authors + doiUrl)
// -----------------------------
const projectsData = [
  {
    id: 1,
    name: "Higher Tungsten Boride",
    image: "assets/projects_pic/stylized/wb.webp",
    description:
      "Discovery, synthesis, and characterization of higher tungsten borides combining evolutionary prediction, density functional theory, and experimental validation. These materials demonstrate exceptional hardness, toughness, and thermal stability.",
    publications: [
      {
        title: "Tungsten borides nanoparticles for X-ray and photothermal sensitization of cancer cells",
        authors: "Anton L. Popov, Nikita N. Chukavin, Darya A. Vinnik, Gleb V. Tikhonowski, Polina Kotelnikova, Islam V. Sozaev, Dinara A. Borodulina, Natalia A. Chadina, Yuliya Z. Vassilyeva, Alexander Y. Pak, Nikolai A. Sokovikov, Anton A. Popov, Andrei V. Kabashin, Alexander G. Kvashnin, Ivan V. Zelepukin",
        journal: "Materials Today Nano (2026)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2026_MatTodayNano.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/pii/S2588842026002518?via%3Dihub"
      },
      {
        title: "Discovery of Chemically Modified Higher Tungsten Boride by a Hybrid GNN/DFT Approach",
        authors: "Nikita A. Matsokin, Roman A. Eremin, Anastasia A. Kuznetsova, Innokentiy S. Humonen, Aliaksei V. Krautsou, Vladimir D. Lazarev, Yuliya Z. Vassilyeva, Alexander Ya. Pak, Semen A. Budennyy, Alexander G. Kvashnin, Andrei A. Osiptsov",
        journal: "npj Computational Materials (2025)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2025_discovery_of_chemically.pdf",
        doiUrl: "https://doi.org/10.1038/s41524-025-01628-z"
      },
      {
        title: "Photocatalytic H2 Generation and CO2 Reduction by WB5−x Cocatalyst of TiO2",
        authors: "Anna Yu. Kurenkova, Aleksandra D. Radina, Viktor S. Baidyshev, Pavel V. Povalyaev, Egor E. Aidakov, Evgeny Yu. Gerasimov, Denis D. Mishchenko, Angelina V. Zhurenok, Alexander Ya. Pak, Ekaterina A. Kozlova, Alexander G. Kvashnin",
        journal: "Applied Surface Science (2024)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2024_photocatalytic_h2_generation.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0169433224008080?via%3Dihub"
      },
      {
        title: "Efficient Synthesis of WB5−x–WB2 Powders with Selectivity for WB5−x Content",
        authors: "Alexander Ya. Pak, Dmitry V. Rybkovskiy, Yuliya Z. Vassilyeva, Ekaterina N. Kolobova, Alexander V. Filimonenko, Alexander G. Kvashnin",
        journal: "Inorganic Chemistry (2022)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2021_synthesis_wb5x.pdf",
        doiUrl: "https://pubs.acs.org/doi/10.1021/acs.inorgchem.1c03880"
      },
      {
        title: "WB5−x: Synthesis, Properties, and Crystal Structure — New Insights into the Long-Debated Compound",
        authors: "Alexander G. Kvashnin, Dmitry V. Rybkovskiy, Vladimir P. Filonenko, Vasilii I. Bugakov, Igor P. Zibrov, Vadim V. Brazhkin, Artem R. Oganov, Andrey A. Osiptsov, Artem Ya. Zakirov",
        journal: "Advanced Science (2020)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2020_wb5x.pdf",
        doiUrl: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202000775"
      },
      {
        title: "New Tungsten Borides, Their Stability and Outstanding Mechanical Properties",
        authors: "Alexander G. Kvashnin, Hayk A. Zakaryan, Changming Zhao, Yifeng Duan, Yulia A. Kvashnina, Congwei Xie, Huafeng Dong, Artem R. Oganov",
        journal: "The Journal of Physical Chemistry Letters (2018)",
        pdfUrl: "assets/pdfs/Higher_Tungtsen_Boride/2018_new_tungtsen_borides.pdf",
        doiUrl: "https://pubs.acs.org/doi/10.1021/acs.jpclett.8b01262"
      }
    ]
  },

  {
    id: 2,
    name: "High-Entropy Materials",
    image: "assets/projects_pic/stylized/high_entropy.webp",
    description:
      "Machine-learning-driven design, synthesis, and thermodynamic modeling of high-entropy carbides and carbonitrides. The project combines deep learning interatomic potentials with plasma and arc-discharge synthesis techniques.",
    publications: [
      {
        title: "High-entropy Ti-Zr-Nb-Hf-Ta carbide and carbonitride coatings fabricated by high-speed arc discharge plasma jet",
        authors: "Dmitry S. Nikitin, Ivan I. Shanenkov, Artur R. Nassyrbayev, Alexander A. Sivkov, Viktor S. Baidyshev, Yulia A. Kvashnina, Nikita A. Matsokin, Alexander Ya. Pak, Alexander G. Kvashnin",
        journal: "International Journal of Refractory Metals and Hard Materials (2026)",
        pdfUrl: "assets/pdfs/all_publications/2026_IJRMHM.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0263436825005025?via%3Dihub"
      },
      {
        title: "Synthesis of High-Entropy Ti–Zr–Nb–Hf–Ta Carbides and Carbonitrides in a High-Speed Arc Plasma Jet",
        authors: "Dmitry S. Nikitin, Ivan I. Shanenkov, Artur Nassyrbayev, Alexander A. Sivkov, Viktor S. Baidyshev, Yulia A. Kvashnina, Nikita A. Matsokin, Alexander Ya. Pak, Alexander G. Kvashnin",
        journal: "Journal of Alloys and Compounds (2025)",
        pdfUrl: "assets/pdfs/High_Entropy_Materials/2025_jalcom_177178.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0925838824037666?via%3Dihub"
      },
      {
        title: "Melting Simulations of High-Entropy Carbonitrides by Deep Learning Potentials",
        authors: "Viktor S. Baidyshev, Christian Tantardini, Alexander G. Kvashnin",
        journal: "Scientific Reports (2024)",
        pdfUrl: "assets/pdfs/High_Entropy_Materials/2024_scirep_28678.pdf",
        doiUrl: "https://www.nature.com/articles/s41598-024-78377-4"
      },
      {
        title: "Machine Learning-Driven Synthesis of TiZrNbHfTaC5 High-Entropy Carbide",
        authors: "Alexander Ya. Pak, Vadim Sotskov, Arina A. Gumovskaya, Yuliya Z. Vassilyeva, Zhanar S. Bolatova, Yulia A. Kvashnina, Gennady Ya. Mamontov, Alexander V. Shapeev, Alexander G. Kvashnin",
        journal: "npj computational Materials (2023)",
        pdfUrl: "assets/pdfs/High_Entropy_Materials/2023_ml.pdf",
        doiUrl: "https://www.nature.com/articles/s41524-022-00955-9"
      }
    ]
  },

  {
    id: 3,
    name: "Functional Materials",
    image: "assets/projects_pic/stylized/functional_materials-detailed-layers.webp",
    description:
      "Computational and experimental studies of functional materials including borides, carbides, thermoelectrics, and low-dimensional systems. Focus on structure–property relationships and scalable synthesis routes.",
    publications: [
      {
        title: "Vacuum-Free Arc Synthesis and Characterization of Crystalline Molybdenum Borides as Instrumental Material",
        authors: "Yuliya Vassilyeva, Yulia Neklya, Mikhail Lukanov, Alexander Kvashnin, Alexander Pak",
        journal: "Thermal Science and Engineering Progress (2025)",
        pdfUrl: "assets/pdfs/Functional_Materials/2025_vacuum_free_arc.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S2451904925009254?via%3Dihub"
      },
      {
        title: "Synthesis and Characterization of Niobium Carbide Thin Films on Diamond Surface for Superconductive Application",
        authors: "R.A. Khmelnitsky, V.P. Martovitsky, J.V. Bondareva, A.I. Kolbatova, N.A. Titova, G.N. Goltsman, F.S. Fedorov, A.V. Egorov, N.A. Matsokin, A.G. Kvashnin, D.G. Kvashnin, S.A. Evlashin",
        journal: "Journal of alloys and Compounds (2024)",
        pdfUrl: "assets/pdfs/Functional_Materials/2024_NbC_site.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0925838823045693?via%3Dihub"
      },
      {
        title: "Large-Scale Synthesis and Applications of Hafnium–Tantalum Carbides",
        authors: "Alexander G. Kvashnin, Dmitry S. Nikitin, Ivan I. Shanenkov, Ilia V. Chepkasov, Yulia A. Kvashnina, Artur Nassyrbayev, Alexander A. Sivkov, Zhanar Bolatova, Alexander Ya. Pak",
        journal: "Advanced Functional Materials (2022)",
        pdfUrl: "assets/pdfs/Functional_Materials/2022_large_scale.pdf",
        doiUrl: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202206289"
      },
      {
        title: "Computational Search for New W–Mo–B Compounds",
        authors: "Alexander G. Kvashnin, Christian Tantardini, Hayk A. Zakaryan, Yulia A. Kvashnina, Artem R. Oganov",
        journal: "Chemistry of Materials (2020)",
        pdfUrl: "assets/pdfs/Functional_Materials/2020_comp_search.pdf",
        doiUrl: "https://pubs.acs.org/doi/10.1021/acs.chemmater.0c02440?ref=pdf"
      }
    ]
  },

  {
    id: 4,
    name: "Catalysts",
    image: "assets/projects_pic/stylized/catalysts.webp",
    description:
      "Atomistic modeling and experimental validation of nanocatalysts for energy and chemical applications. Emphasis on structure-driven tuning of adsorption and catalytic activity in nanoparticles and core–shell systems.",
    publications: [
      {
        title: "Kinetically driven synthesis and high-performance Pt-Pd alloy catalysts for PEM fuel cells",
        authors: "Vladimir E. Guterman, Kirill O. Paperzh, Ilya V. Kantsypa, Ilya V. Chepkasov, Viktor S. Baidyshev, Georgii Bychkov, Alexander G. Kvashnin, Anna M. Kremneva, Kirill K. Volik, Ilya V. Pankov, Vladislav S. Menshchikov, Egor R. Beskopylny",
        journal: "Applied Catalysis B: Environment and Energy (2027)",
        pdfUrl: "assets/pdfs/all_publications/2027_Applied_Catalysis_B_Pt_Pd.pdf",
        doiUrl: "https://doi.org/10.1016/j.apcatb.2026.127718"
      },
      {
        title: "First-principles investigation of ammonia adsorption and N–H activation on W–B nanoclusters",
        authors: "A.V. Iosimovska, M.M. Lukanov, C. Tantardini, A.S. Novikov, V.S. Baidyshev, A.G. Kvashnin",
        journal: "International Journal of Hydrogen Energy (2026)",
        pdfUrl: "assets/pdfs/all_publications/2026_IJHE_WB.pdf",
        doiUrl: "https://doi.org/10.1016/j.ijhydene.2026.158057"
      },
        {
            title: "Evolution of the PtPdCuNiCo High-Entropy Alloy Nanoparticles Structure During Thermal Treatment: Modeling and In Situ Study",
            authors: "Sergey V. Belenov, Anna A. Gavrilova, Dmitry K. Mauer, Egor R. Beskopylny, Alina K. Nevelskaya, Valeria P. Konovalova, Anna M. Kremneva, Evgeniy Yu. Gerasimov, Viktor S. Baidyshev, Alexander G. Kvashnin, Ilya V. Chepkasov",
            journal: "Journal of Alloys and Compounds (2026)",
            pdfUrl: "assets/pdfs/Catalyst/2026_PtPdCuNiCo.pdf",
            doiUrl: "https://doi.org/10.1016/j.jallcom.2026.190381"
        },
        {
            title: "Reactive Gas Modulation Alters Metal Nanostructure Nuclearity and Boosts Catalytic Activity",
            authors: "Alexey S. Galushko, Ilya V. Chepkasov, Ruslan R. Shaydullin, Daniil A. Boiko, Alexander G. Kvashnin, Artem M. Abakumov, Valentine P. Ananikov",
            journal: "Chinese Journal of Catalysis (2026)",
            pdfUrl: "assets/pdfs/all_publications/2026_CJC_Pd_NO.pdf",
            doiUrl: "https://www.sciencedirect.com/science/article/abs/pii/S1872206726650048"
        },
      {
        title: "Encapsulated Nickel Nanowires Inside Plasma-treated Single-Walled Carbon Nanotubes for Urea Oxidation",
        authors: "Aliya R. Vildanova, Anastasia E. Goldt, Sergei V. Porokhin, Alexander G. Kvashnin, Viktor S. Baidyshev, Ilya V. Chepkasov, Fedor S. Fedorov, Kseniya A. Litvintseva, Andrey V. Lalov, Veronika A. Dmitrieva, Marina M. Tepliakova, Albert G. Nasibulin",
        journal: "Small (2025)",
        pdfUrl: "assets/pdfs/Catalyst/Aliya-Small_2025_Vildanova_Encapsulated_Nickel_Nanowires_Inside_Plasma‐treated.pdf",
        doiUrl: "https://onlinelibrary.wiley.com/doi/abs/10.1002/smll.202507040"
      },
      {
        title: "Boosting the Performance of Pt/C Catalysts via Nitrogen-Doped Carbon Support: Insights from Structural and Electrochemical Characterization",
        authors: "Yulia A. Bayan, Egor R. Beskopylny, Evgeny U. Gerasimov, Egor E. Aydakov, Kirill K. Volik, Ilya V. Pankov, Ilya V. Chepkasov, Michael M. Lukanov, Alexander G. Kvashnin, Anastasia A. Alekseenko",
        journal: "Small (2025)",
        pdfUrl: "assets/pdfs/Catalyst/2025_Small.pdf",
        doiUrl: "https://onlinelibrary.wiley.com/doi/10.1002/smll.202510144"
      },
      {
        title: "Cu–Au Nanoparticles Produced by Aggregation of Gas-Phase Metal Atoms for CO Oxidation",
        authors: "Ilya V. Chepkasov, Viktor S. Baidyshev, Artem A. Golubnichiy, Ivan S. Zamulin, Alexander G. Kvashnin, Sergey M. Kozlov",
        journal: "Aggregate (2022)",
        pdfUrl: "assets/pdfs/Catalyst/2022_aggregate.pdf",
        doiUrl: "https://onlinelibrary.wiley.com/doi/10.1002/agt2.273"
      }
    ]
  },

  {
    id: 5,
    name: "New Computational Methods",
    image: "assets/projects_pic/stylized/computational_methods.webp",
    description:
      "Development of new computational approaches for materials discovery, including machine-learning interatomic potentials, hardness models, pseudopotentials, and symbolic regression descriptors.",
    publications: [
      {
        title: "NEPMaker: Active learning of neuroevolution machine learning potential for large cells",
        authors: "Junjie Wang, Haoting Zhang, Shuning Pan, Qiuhan Jia, Chi Ding, Michel M. Lukanov, Faridun Jalolov, Alexander G. Kvashnin, Zheyong Fan, Jian Sun",
        journal: "Chinese Physics B (2026)",
        year: "2026",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2026_nepmaker.pdf",
        doiUrl: "https://iopscience.iop.org/article/10.1088/1674-1056/ae85f8"
      },
        {
            title: "Accurate Predictions of Mechanical Properties Using Active Learning on Local Chemical Configurations: A Case Study of WC–Co Composites",
            authors: "Faridun N. Jalolov, Viktor S. Baidyshev, Alexander G. Kvashnin",
            journal: "Computational Materials Science (2026)",
            pdfUrl: "assets/pdfs/New_Computational_Methods/2026_jalolov_WC_Co.pdf",
            doiUrl: "https://doi.org/10.1016/j.commatsci.2026.114962"
        },
      {
        title: "Mechanical Properties of Single and Polycrystalline Solids from Machine Learning",
        authors: "Faridun N. Jalolov, Evgeny V. Podryabinkin, Artem R. Oganov, Alexander V. Shapeev, Alexander G. Kvashnin",
        journal: "Advanced Theory and Simulations (2024)",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2024_jalolov_mechanical_properties_of_single.pdf",
        doiUrl: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adts.202301171"
      },
      {
        title: "Physically Intuitive Anisotropic Model of Hardness",
        authors: "Faridun N. Jalolov, Alexander G. Kvashnin",
        journal: "Physical Review Materials (2024)",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2024_jalolov.pdf",
        doiUrl: "https://journals.aps.org/prmaterials/abstract/10.1103/PhysRevMaterials.8.123601"
      },
      {
        title: "Material Hardness Descriptor Derived by Symbolic Regression",
        authors: "Christian Tantardini, Hayk A. Zakaryan, Zhong-Kang Han, Tariq Altalhi, Sergey V. Levchenko, Alexander G. Kvashnin, Boris I. Yakobson",
        journal: "Journal of Computational Science (2024)",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2024_tantardini.pdf",
        doiUrl: "https://www.sciencedirect.com/science/article/pii/S1877750324001959?via%3Dihub"
      },
      {
        title: "GIPAW Pseudopotentials of d Elements for Solid-State NMR",
        authors: "Christian Tantardini, Alexander G. Kvashnin, Davide Ceresoli",
        journal: "Materials (2022)",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2022_tantardini.pdf",
        doiUrl: "https://www.mdpi.com/1996-1944/15/9/3347"
      },
      {
        title: "Nanohardness from First Principles with Active Learning on Atomic Environments",
        authors: "Evgeny V. Podryabinkin, Alexander G. Kvashnin, Milad Asgarpour, Igor I. Maslenikov, Danila A. Ovsyannikov, Pavel B. Sorokin, Mikhail Yu Popov, Alexander V. Shapeev",
        journal: "Journal of Chemical Theory and Computation (2021)",
        pdfUrl: "assets/pdfs/New_Computational_Methods/2021_podryabinkin.pdf",
        doiUrl: "https://pubs.acs.org/doi/10.1021/acs.jctc.1c00783?ref=pdf"
      }
    ]
  }
];

// ===== ABOUT HERO PROJECT SHOWCASE =====
const heroCoverSlide = {
  image: 'assets/about/small-2026-cover.webp',
  name: 'Cover of Small, issue 70, 2026'
};
const heroSlides = [heroCoverSlide, ...projectsData];
let heroProjectIndex = 0;
let heroProjectTimer = null;

function heroSlideTitle(slide) {
  if (slide === heroCoverSlide) return localizedText('about.smallCover', slide.name);
  return localizedField('projects', slide.id, 'name', slide.name);
}

function refreshHeroProjectShowcase() {
  const visual = document.querySelector('.about-hero-visual');
  if (!visual) return;

  const slide = heroSlides[heroProjectIndex];
  const isCover = slide === heroCoverSlide;
  const title = heroSlideTitle(slide);
  const image = visual.querySelector('.hero-project-image');
  const caption = visual.querySelector('figcaption');

  visual.classList.toggle('is-cover-slide', isCover);
  image.src = slide.image;
  image.alt = title;
  caption.hidden = isCover;
  if (!isCover) {
    caption.querySelector('.hero-project-title').textContent = title;
    caption.querySelector('.hero-project-description').textContent =
      localizedField('projects', slide.id, 'description', slide.description);
  }

  const isRussian = window.IOCD_I18N?.language === 'ru';
  const previousButton = visual.querySelector('.hero-project-prev');
  const nextButton = visual.querySelector('.hero-project-next');
  const controls = visual.querySelector('.hero-project-controls');
  const dots = visual.querySelector('.hero-project-dots');
  if (previousButton) previousButton.setAttribute('aria-label', isRussian ? 'Предыдущий слайд' : 'Previous slide');
  if (nextButton) nextButton.setAttribute('aria-label', isRussian ? 'Следующий слайд' : 'Next slide');
  if (controls) controls.setAttribute('aria-label', isRussian ? 'Управление слайд-шоу' : 'Slideshow controls');
  if (dots) dots.setAttribute('aria-label', isRussian ? 'Выбрать слайд' : 'Choose a slide');

  visual.querySelectorAll('.hero-project-dot').forEach((dot, index) => {
    const isActive = index === heroProjectIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
    dot.setAttribute('aria-label', `${isRussian ? 'Показать слайд' : 'Show slide'}: ${heroSlideTitle(heroSlides[index])}`);
  });

  visual.classList.remove('is-project-changing');
  void visual.offsetWidth;
  visual.classList.add('is-project-changing');
  window.setTimeout(() => visual.classList.remove('is-project-changing'), 520);
}

function showHeroProject(index) {
  heroProjectIndex = (index + heroSlides.length) % heroSlides.length;
  refreshHeroProjectShowcase();
}

function stopHeroProjectAutoplay() {
  if (!heroProjectTimer) return;
  window.clearInterval(heroProjectTimer);
  heroProjectTimer = null;
}

function startHeroProjectAutoplay() {
  stopHeroProjectAutoplay();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroProjectTimer = window.setInterval(() => showHeroProject(heroProjectIndex + 1), 6500);
}

function initializeHeroProjectShowcase() {
  const visual = document.querySelector('.about-hero-visual');
  const dots = visual?.querySelector('.hero-project-dots');
  if (!visual || !dots || visual.dataset.slideshowReady === 'true') return;

  let touchStartX = null;
  let touchStartY = null;

  visual.dataset.slideshowReady = 'true';
  dots.innerHTML = heroSlides.map((_, index) => (
    `<button class="hero-project-dot" type="button" data-project-index="${index}" aria-pressed="false"></button>`
  )).join('');

  visual.querySelector('.hero-project-prev')?.addEventListener('click', () => {
    showHeroProject(heroProjectIndex - 1);
    startHeroProjectAutoplay();
  });
  visual.querySelector('.hero-project-next')?.addEventListener('click', () => {
    showHeroProject(heroProjectIndex + 1);
    startHeroProjectAutoplay();
  });
  dots.addEventListener('click', event => {
    const dot = event.target.closest('.hero-project-dot');
    if (!dot) return;
    showHeroProject(Number(dot.dataset.projectIndex));
    startHeroProjectAutoplay();
  });

  visual.addEventListener('touchstart', event => {
    const startedOnControl = event.target instanceof Element && event.target.closest('a, button');
    if (event.touches.length !== 1 || startedOnControl) {
      touchStartX = null;
      touchStartY = null;
      return;
    }
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    stopHeroProjectAutoplay();
  }, { passive: true });

  visual.addEventListener('touchend', event => {
    if (touchStartX === null || touchStartY === null || !event.changedTouches.length) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;

    if (Math.abs(deltaX) >= 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      showHeroProject(heroProjectIndex + (deltaX < 0 ? 1 : -1));
    }
    startHeroProjectAutoplay();
  }, { passive: true });

  visual.addEventListener('touchcancel', () => {
    touchStartX = null;
    touchStartY = null;
    startHeroProjectAutoplay();
  }, { passive: true });

  visual.addEventListener('mouseenter', stopHeroProjectAutoplay);
  visual.addEventListener('mouseleave', startHeroProjectAutoplay);
  visual.addEventListener('focusin', stopHeroProjectAutoplay);
  visual.addEventListener('focusout', event => {
    if (!visual.contains(event.relatedTarget)) startHeroProjectAutoplay();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopHeroProjectAutoplay();
    else startHeroProjectAutoplay();
  });

  refreshHeroProjectShowcase();
  startHeroProjectAutoplay();
}

// ===== RESEARCH RESOURCES DATA =====
const resourcesData = [
  {
    id: 1,
    title: "Datasets",
    description: "Here we collect different datasets for atomistic simulations, which can be used to pre-train your own machine learning models for simulations of properties of different materials. We hope this will help you to reduce the number of DFT calculations for creating initial dataset of structures.",
    image: "assets/resources/stylized/datasets-3d.webp",
    items: [
      {
        name: "PbTe mechanics dataset",
        note: "Dataset of PbTe structural configurations suitable for training of ML potentials for simulations of mechanical properties and complex deformations of material. Using this dataset please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=PbTe_mechanics_dataset&id=394" },
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/PbTe_DeepMD" },
          { label: "PAPER", url: "https://pubs.rsc.org/en/content/articlelanding/2025/ta/d5ta00823a"}
        ]
      },
      {
        name: "Nanoindentation dataset",
        note: "Dataset includes structures for training interatomic potentials for simulations of nanoindentation of Carbon, Silicon, SiC (cubic and hexagonal polymorphs), AlN, and BC2N. Using this dataset please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=Nanoindentation_dataset&id=324" },
            {label: "PAPER", url: "https://pubs.acs.org/doi/abs/10.1021/acs.jctc.1c00783"}
        ]
      },
      {
        name: "High-entropy carbonitrides (HECN) dataset",
        note: "Dataset includes structural configurations of crystalline and liquid phases of HfTaTiNbZrCxNy for training deep learning potentials suitable for simulations of melting. Using this dataset please cite PAPER(1) and optionally PAPERS(2-3).",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=DP_HECN_cryst_liquid_dataset&id=321" },
            {label: "PAPER(1)", url: "https://www.nature.com/articles/s41598-024-78377-4"},
            {label: "PAPER(2)", url: "https://www.sciencedirect.com/science/article/abs/pii/S0925838824037666"},
            {label: "PAPER(3)", url: "https://www.sciencedirect.com/science/article/abs/pii/S0263436825005025"}
        ]
      },
      {
        name: "Hf–Ta–C structural dataset",
        note: "Crystal structures of Hf–Ta–C compounds predicted by USPEX. This data can be used for further investigations of Hf-Ta-C system of refractory compounds. Using this dataset please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=Hf-Ta-C_dataset&id=323" },
            {label: "PAPER", url: "https://onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202206289"}
        ]
      },
      {
        name: "Polycrystalline diamond dataset",
        note: "Dataset of carbon structural configurations for training ML potential allowing simulations of polycrystalline diamond with grain boundaries, its mechanical properties, fracture etc. Using this dataset please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=Polycrystal_diamond_dataset&id=325" },
            {label: "PAPER", url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adts.202301171"}
        ]
      },
      {
        name: "Bimetallic core–shell nanoparticles dataset",
        note: "Dataset of atomic structures of bimetallic core–shell nanoparticles  Me@Pt, where Me = Ag, Au, Cu, Co, Ir, Ni, Os, Pd, Rh, Pt, Ru. Each archive contains XYZ files of structural information of nanoclusters with a specific size and different compositions where the final column is the d-band center of each atom. Using this dataset please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/BiClusters" },
            {label: "PAPER", url: "https://www.sciencedirect.com/science/article/abs/pii/S2468606925003387"}
        ]
      },
      {
        name: "CuAu nanoparticles dataset",
        note: "Dataset contains atomic structures of CuAu nanoparticle with different compositions suitable for DFT/ML studies. Additionally information about electronic properties of active sites computed by DFT is presented. Using this dataset please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/AuCu_nanoparticles" },
            {label: "PAPER", url: "https://onlinelibrary.wiley.com/doi/full/10.1002/agt2.273"}
        ]
      },
      {
        name: "Hardness prediction dataset (SISSO)",
        note: "Dataset and code for predicting hardness using symbolic regression descriptors. Using this dataset please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/SISSO_hardness" },
             {label: "PAPER", url: "https://www.sciencedirect.com/science/article/pii/S1877750324001959"}
        ]
      },
      {
        name: "WB5−x surfaces adsorption dataset",
        note: "Dataset contains structural configurations of different gas molecules adsorbed on the surfaces of higher tungsten boride WB5-x. Suitable for training the potentials as well as for comparison DFT data. Using this dataset please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/datasets/detail?pageType=datasets&name=WB5-x-surfaces-POSCARS&id=322" },
            {label: "PAPER", url: "https://www.nature.com/articles/s41598-024-63676-7"}
        ]
      },
     {
        name: "Dataset for WC-Co",
        note: "Dataset of structural configurations of WC, Co, WC-Co to train MTP model for simulations of mechanical properties of WC-Co ceramic. Using this dataset please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://gitlab.com/faridunjalolov/mtp-for-wc-co-composite-system/" },
            { label: "PAPER", url: "https://www.sciencedirect.com/science/article/abs/pii/S0927025626004817"}
        ]
      },  
        {
        name: "Dataset for AuPt nanoparticles",
        note: "Structures of AuPt nanoclusters predicted by USPEX together with dataset for training of MTP models for simulations of chemical reactor with/without graphene support. Using this dataset please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/AuPt_uspex" },
            { label: "PAPER", url: "https://iocd.ru"}
        ]
      },  
    ]
  },

  {
    id: 2,
    title: "Pre-trained Models",
    description: "Here we collect our ready-to-use interatomic potentials for large-scale simulations for different systems. If you would not like to train your own model for some systems you can use our models.",
    image: "assets/resources/stylized/models-3d.webp",
    items: [
      {
        name: "DeePMD potential for high-entropy carbonitrides",
        note: "Pre-trained DeePMD potential for simulations of melting and mechanical properties of high-entropy carbonitrides. Corresponding dataset is presented above. Using this model please cite PAPER(1) and optionally PAPERS(2-3).",
        links: [
          { label: "URL", url: "https://www.aissquare.com/models/detail?pageType=models&name=DP_HECN_model&id=320" },
             {label: "PAPER(1)", url: "https://www.nature.com/articles/s41598-024-78377-4"},
            {label: "PAPER(2)", url: "https://www.sciencedirect.com/science/article/abs/pii/S0925838824037666"},
            {label: "PAPER(3)", url: "https://www.sciencedirect.com/science/article/abs/pii/S0263436825005025"}
        ]
      },
      {
        name: "DeePMD potential for PbTe",
        note: "Pre-trained DeePMD potential for mechanical simulations of PbTe. Using this model please cite the following PAPER.",
        links: [
          { label: "URL", url: "https://www.aissquare.com/models/detail?pageType=models&name=PbTe_mechanics_potentials&id=393" },
            { label: "PAPER", url: "https://pubs.rsc.org/en/content/articlelanding/2025/ta/d5ta00823a"}
        ]
      },
     {
        name: "MTP potential for WC-Co",
        note: "Pre-trained MTP model for simulations of mechanical properties of WC-Co ceramic. Training dataset of structural configurations included. Using this model please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://gitlab.com/faridunjalolov/mtp-for-wc-co-composite-system/" },
            { label: "PAPER", url: "https://www.sciencedirect.com/science/article/abs/pii/S0927025626004817"}
        ]
      },
      {
        name: "MTP potential for AuPt@graphene with CO atmosphere",
        note: "Pre-trained MTP model for simulations of chemical reactor containing free-standing or supported by graphene AuPt nanoparticles with CO atmosphere. Training dataset of structural configurations included. Using this model please cite the following PAPER.",
        links: [
          { label: "GitHub", url: "https://github.com/AlexanderKvashnin/AuPt_uspex/tree/main/MLIP" },
            { label: "PAPER", url: "https://onlinelibrary.wiley.com/doi/10.1002/smll.75835"}
        ]
      },
    ]
  },

 {
    id: 3,
    title: "Our codes",
    description: "Here we collect our codes useful for data-processing.",
    image: "assets/resources/stylized/codes-3d.webp",
    items: [
      {
        name: "gpucohp",
        note: "Chemical-bonding analysis from a VASP WAVECAR on a GPU. Using this code please cite our paper.",
        links: [
          { label: "GITHUB", url: "https://github.com/daneKKK/gpucohp/tree/main" },
             {label: "ZENODO", url: "https://doi.org/10.5281/zenodo.22983563"},
            {label: "TESTSET", url: "https://doi.org/10.5281/zenodo.22996181"}, 
          {label: "PAPER", url: "https://arxiv.org/abs/2610.25295"}
        ]
      },
      {
        name: "ALLCC",
        video: "assets/resources/allcc-demo.mp4",
        poster: "assets/resources/allcc-poster.webp",
        note: "Active learning of Moment Tensor Potentials on local chemical configurations: you give a structure, ALLCC returns the elastic tensor, the moduli, the hardness and stress–strain curves, with DFT accuracy at the scale of large structures. Using this code please cite our papers.",
        links: [
          { label: "GITLAB", url: "https://gitlab.com/faridunjalolov/project" },
             {label: "PAPER(1)", url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adts.202301171"},
            {label: "PAPER(2)", url: "https://linkinghub.elsevier.com/retrieve/pii/S0927025626004817"}
        ]
      },
    ]
  }
];


// ===== COLLABORATORS DATA =====
const collaboratorsData = [
  {
    id: 1,
    name: "Ekaterina Kozlova",
    position: "Professor of RAS, DSc in Physics and Mathematics",
    affiliation: "Boreskov Institute of Catalysis",
    website: "https://scholar.google.com/citations?user=ADaJ2iIAAAAJ&hl=en"
  },
  {
    id: 2,
    name: "Alexander Pak",
    position: "DSc in Technical Science, Head of the Energy of the Future strategic project",
    affiliation: "National Research Tomsk Polytechnic University",
    website: "https://scholar.google.com/citations?user=lyLIYDoAAAAJ&hl=ru"
  },
  {
    id: 3,
    name: "Anastasia Alekseenko",
    position: "PhD in Chemical Sciences",
    affiliation: "Southern Federal University",
    website: "https://scholar.google.com/citations?user=078eav0AAAAJ&hl=en"
  },
  {
    id: 4,
    name: "Jian Sun",
    position: "Professor of Physics",
    affiliation: "National Laboratory of Solid State Microstructures, Nanjing University",
    website: "https://scholar.google.com/citations?user=nYzR4oAAAAAJ&hl=en"
  },
  {
    id: 5,
    name: "Dmitrii Semenok",
    position: "PhD in Materials Science",
    affiliation: "Center for High Pressure Science & Technology Advanced Research, Beijing, China",
    website: "https://scholar.google.com/citations?user=ZDUeitwAAAAJ&hl=en"
  },
  {
    id: 6,
    name: "Dmitry Kvashnin",
    position: "DSc in Physics and Mathematics, Head of the Center for Computer Simulation of Inorganic and Composite Nanoscale Materials",
    affiliation: "Emanuel Institute of Biochemical Physics, RAS",
    website: "https://scholar.google.ru/citations?user=iD1tun0AAAAJ"
  },
  {
    id: 7,
    name: "Christian Tantardini",
    position: "PhD in Materials Science, Research Scientist III (Assistant Professor)",
    affiliation: "Center for Integrative Petroleum Research",
    website: "https://scholar.google.com/citations?hl=en&user=QCZdlUQAAAAJ"
  },
  {
    id: 8,
    name: "Alexander Shapeev",
    position: "PhD, Head of Laboratory of Artificial Intelligence for Materials Design",
    affiliation: "Skolkovo Institute of Science and Technology",
    website: "https://scholar.google.com/citations?user=NMyIbIwAAAAJ&hl=en"
  },
  {
    id: 9,
    name: "Boris Yakobson",
    position: "Professor of Materials Science & NanoEngineering, and of Chemistry",
    affiliation: "Rice University",
    website: "https://scholar.google.com/citations?user=OYtx5csAAAAJ&hl=en"
  },
  {
    id: 10,
    name: "Hayk Zakaryan",
    position: "PhD in Materials Science",
    affiliation: "Computational Materials Science Lab, Yerevan State University",
    website: "https://scholar.google.com/citations?user=j4e2qYUAAAAJ&hl=ru"
  },
    {
        id: 11,
        name: "Stanislav Evlashin",
        position: "DSc in Chemistry, Associate Professor in the Center for Materials Technologies",
        affiliation: "Skolkovo Institute of Science and Technology",
        website: "https://scholar.google.com/citations?user=-MlPGEwAAAAJ&hl=ru"
    },
    {
        id: 12,
        name: "Sergey Kozlov",
        position: "PhD in Chemistry, Assistant Professor in the Department of Chemical and Biomolecular Engineering",
        affiliation: "National University of Singapore",
        website: "https://scholar.google.com/citations?user=vZCaqdkAAAAJ"
    },
    {
        id: 13,
        name: "Albert Nasibulin",
        position: "DSc in Physics and Mathematics, Head of the Nanomaterials Laboratory, Professor in the Center for Photonics Technologies",
        affiliation: "Skolkovo Institute of Science and Technology",
        website: "https://scholar.google.ru/citations?user=lIiKbh4AAAAJ&hl=en",
        profileWebsite: "https://nanonasibulin.com/"
    },
    {
        id: 14,
        name: "Valentine Ananikov",
        position: "Academician of RAS, DSc in Chemistry",
        affiliation: "Zelinsky Institute of Organic Chemistry, RAS",
        website: "https://scholar.google.com/citations?user=V2bwOqsAAAAJ&hl=ru",
        profileWebsite: "https://ananikovlab.ru/"
    },
    {
        id: 15,
        name: "Haiyang Niu",
        position: "PhD in Materials Science",
        affiliation: "Professor at Northwestern Polytechnical University",
        website: "https://scholar.google.com/citations?user=KiFmkVoAAAAJ&hl=en"
    },
    {
        id: 16,
        name: "Congwei Xie",
        position: "PhD in Materials Science",
        affiliation: "Professor at Xinjiang Technical Institute of Physics and Chemistry, CAS",
        website: "https://scholar.google.com/citations?user=WUI1T-8AAAAJ&hl=en"
    },
    {
        id: 17,
        name: "Artem Oganov",
        position: "DSc in materials science",
        affiliation: "Distinguished Professor at Skolkovo Institute of Science and Technology, MAE, FRSC, APS Fellow",
        website: "https://scholar.google.com/citations?user=PqAlzTcAAAAJ&hl=en",
        profileWebsite: "https://uspex-team.org/en"
    },
    {
        id: 18,
        name: "Roman Eremin",
        position: "PhD in Materials Science",
        affiliation: "AIRI",
        website: "https://scholar.google.com/citations?user=ZVGVPwsAAAAJ&hl=ru"
    }
];

// ===== TEAM FUNCTIONS =====
function teamPortraitStyle(member) {
    if (!member.photoCrop) return '';
    // Square crop coordinates are fractions of the original image width.
    // The same frame scales with the card and the profile modal.
    const { x, y, size } = member.photoCrop;
    const background = size > 1 ? '--portrait-background: #fff;' : '';
    return `--portrait-width: ${100 / size}%; --portrait-left: ${-100 * x / size}%; --portrait-top: ${-100 * y / size}%; --portrait-height: auto; ${background}`;
}

function initializeTeam() {
    const teamGrid = document.querySelector('.team-grid');
    const alumniGrid = document.querySelector('.alumni-grid');
    if (!teamGrid || !alumniGrid) return;
    
    teamGrid.innerHTML = '';
    alumniGrid.innerHTML = '';

    teamData.forEach(member => {
        const localizedName = localizedField('team', member.id, 'name', member.name);
        const el = document.createElement('div');
        el.className = 'team-member';
        el.innerHTML = `
            <div class="member-photo" style="${teamPortraitStyle(member)}">
                <img src="${member.photo}" alt="${localizedName}" loading="lazy" decoding="async" onerror="this.style.display='none'">
            </div>
            <h3>${localizedName}</h3>
            <p>${localizedField('team', member.id, 'position', member.position)}</p>
        `;
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', window.IOCD_I18N?.language === 'ru' ? `Открыть профиль: ${localizedName}` : `View ${localizedName}'s profile`);
        el.addEventListener('click', () => openTeamModal(member));
        el.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            openTeamModal(member);
        });
        teamGrid.appendChild(el);
    });

    alumniData.forEach(member => {
        const localizedName = localizedField('alumni', member.id, 'name', member.name);
        const el = document.createElement('div');
        el.className = 'team-member alumni-member';
        el.innerHTML = `
            <div class="member-photo" style="${teamPortraitStyle(member)}">
                <img src="${member.photo}" alt="${localizedName}" loading="lazy" decoding="async" onerror="this.style.display='none'">
            </div>
            <h3>${localizedName}</h3>
        `;
        alumniGrid.appendChild(el);
    });
}

function openTeamModal(member) {
  const modal = document.getElementById('teamModal');
  if (!modal) return;

  const body = modal.querySelector('.modal-body');
  if (!body) return;

  const localizedName = localizedField('team', member.id, 'name', member.name);

  body.innerHTML = `
    <div class="modal-team-member">
      <div class="modal-photo" style="${teamPortraitStyle(member)}">
        <img src="${member.photo}" alt="${localizedName}" decoding="async" onerror="this.style.display='none'">
      </div>

      <div class="modal-info">
        <h2 id="teamModalTitle">${localizedName}</h2>
        <p><strong>${localizedText('dynamic.position', 'Position:')}</strong> ${localizedField('team', member.id, 'position', member.position)}</p>
        <p><strong>${localizedText('dynamic.bio', 'Bio:')}</strong> ${localizedField('team', member.id, 'bio', member.bio)}</p>

        ${member.website ? `<a href="${member.website}" target="_blank" rel="noopener" class="team-btn">Google Scholar</a>` : ''}
        ${member.cv ? `<a href="${member.cv}" target="_blank" rel="noopener" class="team-btn">CV</a>` : ''}
      </div>
    </div>
  `;

  modal.style.display = 'block';
  modal.setAttribute('data-member-id', member.id);
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  lastFocusedElement = document.activeElement;
  modal.querySelector('.close')?.focus();
}

let lastFocusedElement = null;

function closeTeamModal() {
  const modal = document.getElementById('teamModal');
  if (!modal || modal.style.display === 'none') return;

  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  lastFocusedElement?.focus();
}



   



// ================= PROJECTS FUNCTIONS =================

// ---- sorting helpers (explicit year, then PDF filename prefix: YYYY_...) ----
function getYearFromPdfUrl(url) {
  const file = (url || '').split('/').pop() || '';
  const m = file.match(/^(\d{4})/);
  return m ? parseInt(m[1], 10) : 0;
}

function sortPublicationsDescByYear(list) {
  return [...(list || [])].sort((a, b) => {
    const ya = Number(a.year) || getYearFromPdfUrl(a.pdfUrl || '');
    const yb = Number(b.year) || getYearFromPdfUrl(b.pdfUrl || '');
    if (yb !== ya) return yb - ya;
    return (b.title || '').localeCompare(a.title || '');
  });
}

// ---- render publications for Projects (title + authors gray + PDF + DOI) ----
function renderProjectPublications(list) {
  if (!list || !list.length) return `<p>${localizedText('dynamic.noPublications', 'No publications yet.')}</p>`;

  return `
    <div class="project-pubs">
      ${list.map(pub => `
        <div class="project-pub-row">

          <div class="project-pub-text">
            <div class="project-pub-title">${pub.title || ''}</div>
            ${pub.authors ? `<div class="project-pub-authors">${pub.authors}</div>` : ''}
            ${pub.journal ? `<div class="project-pub-journal" style="color: black; font-weight: bold; font-size: 0.9em;">${pub.journal}</div>` : ''}
          </div>

          <div class="project-pub-links">
            ${pub.pdfUrl ? `<a class="link-pdf" href="${pub.pdfUrl}" target="_blank" rel="noopener">PDF</a>` : ''}
            ${pub.doiUrl ? `<a class="link-doi" href="${pub.doiUrl}" target="_blank" rel="noopener">DOI</a>` : ''}
          </div>

        </div>
      `).join('')}
    </div>
  `;
}

// ---- main initializer (collapsed: description+image visible; expanded: publications only) ----
function initializeProjects() {
  const container = document.querySelector('.projects-list');
  if (!container) return;

  container.innerHTML = projectsData.map(p => `
    <div class="project-section" data-id="${p.id}">

      <div class="project-header">
        <div class="project-content">
          <h2 class="project-title">${localizedField('projects', p.id, 'name', p.name || '')}</h2>
          ${p.description ? `<p class="project-short">${localizedField('projects', p.id, 'description', p.description)}</p>` : ''}
        </div>

        <div class="project-image">
          ${p.image ? `<img src="${p.image}" alt="${localizedField('projects', p.id, 'name', p.name || 'project image')}" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
        </div>
      </div>

      <div class="project-details">
        ${renderProjectPublications(sortPublicationsDescByYear(p.publications))}
      </div>

    </div>
  `).join('');

  container.querySelectorAll('.project-header').forEach(header => {
    header.addEventListener('click', function () {
      const section = this.closest('.project-section');
      if (!section) return;

      const details = section.querySelector('.project-details');
      if (!details) return;

      // close others
      container.querySelectorAll('.project-details').forEach(d => {
        if (d !== details) d.classList.remove('active');
      });

      // toggle current
      details.classList.toggle('active');
    });
  });
}

// ===== RESEARCH RESOURCES FUNCTIONS =====
function renderResourceItems(items, sectionId) {
  if (!items || !items.length) return `<p>${localizedText('dynamic.noItems', 'No items yet.')}</p>`;

  return `
    <div class="resource-items">
      ${items.map((it, itemIndex) => `
        <div class="resource-item">
          <div class="resource-item-top">
            <div class="resource-item-text">
              <div class="resource-item-title">${window.IOCD_I18N?.resourceField(sectionId, itemIndex, 'name', it.name || '') ?? (it.name || '')}</div>
              ${it.note ? `<div class="resource-item-note">${window.IOCD_I18N?.resourceField(sectionId, itemIndex, 'note', it.note) ?? it.note}</div>` : ''}
            </div>

            <div class="resource-item-links">
              ${(it.links || []).map(l => `
                <a class="resource-link-btn" href="${l.url}" target="_blank" rel="noopener">${l.label || 'URL'}</a>
              `).join('')}
            </div>
          </div>
          ${it.video ? `
            <figure class="resource-code-video">
              <video controls playsinline preload="none" poster="${it.poster}" width="1920" height="1080" aria-label="${localizedText('resources.allccDemo', 'ALLCC demonstration')}">
                <source src="${it.video}" type="video/mp4">
                <a href="${it.video}">${localizedText('resources.downloadVideo', 'Download video')}</a>
              </video>
              <figcaption>${localizedText('resources.allccDemo', 'ALLCC demonstration')}</figcaption>
            </figure>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function initializeResources() {
  const container = document.querySelector('.resources-list');
  if (!container) return;

  container.innerHTML = resourcesData.map(section => `
    <div class="resource-section" data-id="${section.id}">

      <div class="resource-header">
        <div class="resource-content">
          <h2 class="resource-title">${localizedField('resources', section.id, 'title', section.title || '')}</h2>
          ${section.description ? `<p class="resource-short">${localizedField('resources', section.id, 'description', section.description)}</p>` : ''}
        </div>

        <div class="resource-image">
          ${section.image ? `<img src="${section.image}" alt="${localizedField('resources', section.id, 'title', section.title || 'resource image')}" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
        </div>
      </div>

      <div class="resource-details">
        ${renderResourceItems(section.items, section.id)}
      </div>

    </div>
  `).join('');

  container.querySelectorAll('.resource-header').forEach(header => {
    header.addEventListener('click', function () {
      const section = this.closest('.resource-section');
      if (!section) return;

      const details = section.querySelector('.resource-details');
      if (!details) return;

      // close others
      container.querySelectorAll('.resource-details').forEach(d => {
        if (d !== details) {
          d.classList.remove('active');
          d.querySelectorAll('video').forEach(video => video.pause());
        }
      });

      // toggle current
      details.classList.toggle('active');
      if (!details.classList.contains('active')) {
        details.querySelectorAll('video').forEach(video => video.pause());
      }
    });
  });
}



// ===== COLLABORATORS FUNCTIONS =====
function initializeCollaborators() {
  const collaboratorsGrid = document.querySelector('.collaborators-grid');
  if (!collaboratorsGrid) return;

  collaboratorsGrid.innerHTML = '';
  const sortedCollaborators = [...collaboratorsData].sort((a, b) => {
    const surnameA = a.name.trim().split(/\s+/).at(-1);
    const surnameB = b.name.trim().split(/\s+/).at(-1);
    return surnameA.localeCompare(surnameB, 'en') || a.name.localeCompare(b.name, 'en');
  });
  sortedCollaborators.forEach(person => {
    const el = document.createElement('div');
    el.className = 'collaborator-card';
    el.innerHTML = `
      <h3>${person.name}</h3>
      <p><strong>${localizedField('collaborators', person.id, 'position', person.position)}</strong></p>
      <p>${localizedField('collaborators', person.id, 'affiliation', person.affiliation)}</p>
      <div class="collaborator-links">
        <a href="${person.website}" target="_blank" rel="noopener noreferrer" class="collaborator-link">Google Scholar</a>
        ${person.profileWebsite ? `<a href="${person.profileWebsite}" target="_blank" rel="noopener noreferrer" class="collaborator-link">${localizedText('collaborators.website', 'Website')}</a>` : ''}
      </div>
    `;
    collaboratorsGrid.appendChild(el);
  });
}

// ============= COURSES FUNCTIONS ===========
// Course section functionality
function initializeCourses() {
    const courseHeaders = document.querySelectorAll('.course-header');
    
    courseHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const courseSection = this.parentElement;
            const courseDetails = courseSection.querySelector('.course-details');
            
            // Close all other course details
            document.querySelectorAll('.course-details').forEach(details => {
                if (details !== courseDetails) {
                    details.classList.remove('active');
                }
            });
            
            // Toggle current course details
            courseDetails.classList.toggle('active');
        });
    });
}



/* ===== PUBLICATIONS FUNCTIONS =====
async function loadPublications() {
    const publicationsList = document.querySelector('.publications-list');
    if (!publicationsList) return;
    
    publicationsList.innerHTML = '<p>Loading publications...</p>';
    try {
        const publications = await simulateGoogleScholarFetch();
        publicationsList.innerHTML = '';
        publications.forEach(pub => {
            const el = document.createElement('div');
            el.className = 'publication-item';
            el.innerHTML = `
                <h3>${pub.title}</h3>
                <p><strong>Authors:</strong> ${pub.authors}</p>
                <p><strong>Journal:</strong> ${pub.journal}</p>
                <p><strong>Year:</strong> ${pub.year}</p>
                <a href="${pub.url}" target="_blank">View Publication</a>
            `;
            publicationsList.appendChild(el);
        });
    } catch {
        publicationsList.innerHTML = '<p>Error loading publications. Please try again later.</p>';
    }
}
*/
// ===== PUBLICATIONS FUNCTIONS =====
let publicationCatalog = null;

function normalizePublicationSearch(value) {
    return String(value).replace(/<[^>]*>/g, '').normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function loadPublications() {
    if (!document.querySelector('.publications-list')) return;
    if (!publicationCatalog) {
        publicationCatalog = getPublicationData().map(pub => ({ ...pub, type: 'article' }));
        // Include the site's featured reviews without duplicating existing entries.
        reviewsData.forEach(review => {
            const reviewTitle = normalizePublicationSearch(review.title);
            const match = publicationCatalog.find(pub => {
                const title = normalizePublicationSearch(pub.title);
                return title === reviewTitle || title.replace(/ a review$/, '') === reviewTitle;
            });
            if (match) {
                match.type = 'review';
            } else {
                publicationCatalog.push({
                    title: review.title, authors: review.authors,
                    journal: review.journal || '', year: review.year, type: 'review',
                    links: [
                        { type: 'PDF', url: review.pdfUrl },
                        { type: 'Journal', url: review.journalUrl.trim() }
                    ]
                });
            }
        });
        publicationCatalog.forEach(pub => {
            pub.searchText = normalizePublicationSearch([
                pub.title, pub.authors, pub.journal, pub.year,
                ...(pub.links || []).map(link => link.url)
            ].join(' '));
        });

        const yearSelect = document.getElementById('publication-year');
        const years = [...new Set(publicationCatalog.map(pub => pub.year))]
            .sort((a, b) => Number(b) - Number(a));
        years.forEach(year => yearSelect.add(new Option(year, year)));

        document.getElementById('publication-search').addEventListener('input', renderPublications);
        ['publication-type', 'publication-year', 'publication-sort'].forEach(id => {
            document.getElementById(id).addEventListener('change', renderPublications);
        });
        document.getElementById('publication-reset').addEventListener('click', () => {
            document.getElementById('publication-search').value = '';
            document.getElementById('publication-type').value = 'all';
            yearSelect.value = 'all';
            document.getElementById('publication-sort').value = 'desc';
            renderPublications();
            document.getElementById('publication-search').focus();
        });
    }
    renderPublications();
}

function renderPublications() {
    if (!publicationCatalog) return;
    const search = document.getElementById('publication-search');
    search.placeholder = localizedText('publications.placeholder', 'Title, author, journal or DOI');
    const terms = normalizePublicationSearch(search.value).split(/\s+/).filter(Boolean);
    const type = document.getElementById('publication-type').value;
    const year = document.getElementById('publication-year').value;
    const direction = document.getElementById('publication-sort').value === 'asc' ? 1 : -1;
    const results = publicationCatalog.filter(pub =>
        (type === 'all' || pub.type === type) &&
        (year === 'all' || pub.year === year) &&
        terms.every(term => pub.searchText.includes(term))
    ).sort((a, b) => direction * (Number(a.year) - Number(b.year)));

    document.getElementById('publication-count').textContent =
        localizedText('publications.count', 'Showing {shown} of {total}')
            .replace('{shown}', results.length).replace('{total}', publicationCatalog.length);
    const list = document.querySelector('.publications-list');
    if (!results.length) {
        const empty = document.createElement('p');
        empty.className = 'publication-empty';
        empty.textContent = localizedText('publications.empty', 'No publications found. Change your search or reset the filters.');
        list.replaceChildren(empty);
        return;
    }
    const items = results.map(pub => {
        const item = document.createElement('article');
        item.className = 'publication-item';
        item.dataset.year = pub.year;
        item.dataset.type = pub.type;
        const links = pub.links?.length ? pub.links : (pub.url ? [{ type: 'PDF', url: pub.url }] : []);
        item.innerHTML = `
            <span class="publication-kind">${localizedText(`publications.${pub.type}`, pub.type === 'review' ? 'Review' : 'Article')}</span>
            <h3>${pub.title}</h3>
            <p><strong>${localizedText('dynamic.authors', 'Authors:')}</strong> ${pub.authors}</p>
            ${pub.journal ? `<p><strong>${localizedText('dynamic.journal', 'Journal')}:</strong> ${pub.journal}</p>` : ''}
            <p><strong>${localizedText('publications.year', 'Year')}:</strong> ${pub.year}</p>
            ${links.length ? `<div class="links">${links.map(link =>
                `<a href="${link.url}" target="_blank" rel="noopener" class="link-${link.type === 'PDF' ? 'pdf' : 'doi'}">${link.type === 'Journal' ? localizedText('dynamic.journal', 'Journal') : link.type}</a>`
            ).join('')}</div>` : ''}
        `;
        return item;
    });
    list.replaceChildren(...items);
}

function getPublicationData() {
    return [
               {
                    title: "Kinetically driven synthesis and high-performance Pt-Pd alloy catalysts for PEM fuel cells",
                    authors: "V.E. Guterman, K.O. Paperzh, I.V. Kantsypa, I.V. Chepkasov, V.S. Baidyshev, G. Bychkov, A.G. Kvashnin, A.M. Kremneva, K.K. Volik, I.V. Pankov, V.S. Menshchikov, E.R. Beskopylny",
                    journal: "Applied Catalysis B: Environment and Energy",
                    year: "2027",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2027_Applied_Catalysis_B_Pt_Pd.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.apcatb.2026.127718" }
                    ]
                },
               {
                    title: "Tungsten borides nanoparticles for X-ray and photothermal sensitization of cancer cells",
                    authors: "A.L. Popov, N.N. Chukavin, D.A. Vinnik, G.V. Tikhonowski, P. Kotelnikova, I.V. Sozaev, D.A. Borodulina, N.A. Chadina, Yu.Z. Vassilyeva, A.Ya. Pak, N.A. Sokovikov, A.A. Popov, A.V. Kabashin, A.G. Kvashnin, I.V. Zelepukin",
                    journal: "Materials Today Nano",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "assets/pdfs/Higher_Tungtsen_Boride/2026_MatTodayNano.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/pii/S2588842026002518?via%3Dihub" }
                    ]
                },
                {
                    title: "NEPMaker: Active learning of neuroevolution machine learning potential for large cells",
                    authors: "J. Wang, H. Zhang, S. Pan, Q. Jia, C. Ding, M.M. Lukanov, F. Jalolov, A.G. Kvashnin, Z. Fan, J. Sun",
                    journal: "Chinese Physics B",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_nepmaker.pdf" },
                        { type: "DOI", url: "https://iopscience.iop.org/article/10.1088/1674-1056/ae85f8" }
                    ]
                },
                {
                    title: "First-principles investigation of ammonia adsorption and N–H activation on W–B nanoclusters",
                    authors: "A.V. Iosimovska, M.M. Lukanov, C. Tantardini, A.S. Novikov, V.S. Baidyshev, A.G. Kvashnin",
                    journal: "International Journal of Hydrogen Energy",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_IJHE_WB.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.ijhydene.2026.158057" }
                    ]
                },
                {
                    title: "Defect-Enhanced Low-Temperature CO Oxidation on Graphene-Supported Pt-Au Nanoclusters",
                    authors: "I.V. Chepkasov, V.S. Baidyshev, A.D. Radina, M.M. Lukanov, V.S. Baturin, M. Lazarev, N.V. Ter-Oganessian, A.S. Galushko, M.N. Khrizanforov, V.P. Ananikov, A.G. Kvashnin",
                    journal: "Small",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_Small_PtAu_Gr.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1002/smll.75835" }
                    ]
                },
                {
                    title: "Accurate predictions of mechanical properties using active learning on local chemical configurations: A case study of WC–Co composites",
                    authors: "F.N. Jalolov, V.S. Baidyshev, A.G. Kvashnin",
                    journal: "Computational Materials Science",
                    year: "2026",
                    links: [
                    { type: "PDF", url: "/assets/pdfs/all_publications/2026_jalolov_WC_Co.pdf" },
                    { type: "DOI", url: "https://doi.org/10.1016/j.commatsci.2026.114962" }
                        ]
                    },
                {
                    title: "Evolution of the PtPdCuNiCo high-entropy alloy nanoparticles structure during thermal treatment: Modeling and in situ study",
                    authors: "S.V. Belenov, A.A. Gavrilova, D.K. Mauer, E.R. Beskopylny, A.K. Nevelskaya, V.P. Konovalova, A.M. Kremneva, E.Yu. Gerasimov, V.S. Baidyshev, A.G. Kvashnin, I.V. Chepkasov",
                    journal: "Journal of Alloys and Compounds",
                    year: "2026",
                    links: [
                    { type: "PDF", url: "/assets/pdfs/all_publications/2026_PtPdCuNiCo.pdf" },
                    { type: "DOI", url: "https://doi.org/10.1016/j.jallcom.2026.190381" }
                    ]
                    },
                
                {
                    title: "Reactive Gas Modulation Alters Metal Nanostructure Nuclearity and Boosts Catalytic Activity",
                    authors: "A.S. Galushko, I.V. Chepkasov, R.R. Shaydullin, D.A. Boiko, A.G. Kvashnin, A.M. Abakumov, V.P. Ananikov",
                    journal: "Chinese Journal of Catalysis",
                     year: "2026",
                     links: [
                    { type: "PDF", url: "/assets/pdfs/all_publications/2026_CJC_Pd_NO.pdf" },
                    { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S1872206726650048" }
                         ]
                        },
                 {
                    title: "Recent advances, challenges and future perspectives of polycyclic aromatic hydrocarbons as materials for metal-ion batteries – A comprehensive review",
                    authors: "I.V. Chepkasov, S.A. Evlashin, A.G. Kvashnin",
                    journal: "Progress in Materials Science",
                     year: "2026",
                      links: [
                        { type: "PDF", url: "/assets/review/2026_JPMS101713.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0079642526000605?via%3Dihub" }
                          ]
                        },
                
                {
                    title: "High-Entropy Carbide as Cocatalyst for TiO<sub>2</sub> in Photocatalytic CO<sub>2</sub> Reduction",
                    authors: "A.D. Radina, A.Yu. Kurenkova, V.S. Baidyshev, P.V. Povalyaev, A.A. Saraev, R.F. Alekseev, V.A. Lomakina, E.E. Aydakov, E.Yu. Gerasimov, D.D. Mishchenko, A.Ya. Pak, E.A. Kozlova, A.G. Kvashnin",
                    journal: "Materials Today Energy",
                     year: "2026",
                      links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_radina_high_entropy_carbide.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.mtener.2026.102206" }
                          ]
                        },

                {
                    title: "High-entropy Ti-Zr-Nb-Hf-Ta carbide and carbonitride coatings fabricated by high-speed arc discharge plasma jet",
                    authors: "D.S. Nikitin, I.I. Shanenkov, A. Nassyrbayev, A.A. Sivkov, V.S. Baidyshev, Yu.A. Kvashnina, N.A. Matsokin, A.Ya. Pak, A.G. Kvashnin",
                    journal: "Int. J. Refr. Met. Hard Mater.",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_IJRMHM.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.ijrmhm.2025.107537" }
                    ]
                },
                {
                    title: "Tuning Thermal Conductivity and Electron-Phonon Interactions in Carbon and Boron Nitride Moiré Diamanes via Twist Angle Manipulation",
                    authors: "R. Arabov, N. Rybin, v. Demin, M. Polovinkin, A. Kvashnin, L. Chernozatonskii, A. Shapeev",
                    journal: "Appl. Surf. Sci.",
                    year: "2026",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2026_ASS.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.apsusc.2025.164801" }
                    ]
                },
                {
                    title: "Admittance spectroscopy of 2–5 nm detonation diamonds in NaCl-nanodiamond mixture. Electronic properties of small nanodiamonds",
                    authors: "S.G. Buga, M.Yu. Popov, D.A. Ovsyannikov, V.S. Baidyshev, A.G. Kvashnin",
                    journal: "Diam. Rel. Mat.",
                    year: "2025",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_DIAMAT.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.diamond.2025.113184" }
                    ]
                },
                {
                    title: "Multilayers Alkali Metal Structures a Way to High Capacity and Fast Charging Carbon-Based Metal-Ion Battery. A Review",
                    authors: "I.V. Chepkasov, A.G. Kvashnin",
                    journal: "Small",
                    year: "2025",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_Small_rev.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1002/smll.202508433" }
                    ]
                },
                {
                    title: "Core-dictated tuning of the performance of amorphous and crystalline TM@Pt and HEA@Pt core-shell nanoparticles catalysts",
                    authors: "I.V. Chepkasov, V.S. Baidyshev, A.G. Kvashnin",
                    journal: "Mat. Today. Energy",
                    year: "2025",
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_MTE_core_shell.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.mtener.2025.102130" }
                    ]
                },
                { 
                    title: "Boosting the Performance of Pt/C Catalysts via Nitrogen-Doped Carbon Support: Insights from Structural and Electrochemical Characterization", 
                    authors: "Yu.A. Bayan, E.R. Beskopylny, E.U. Gerasimov, E.E. Aydakov, K.K. Volik, I.V. Pankov, I.V. Chepkasov, M.M. Lukanov, A.G. Kvashnin, A.A. Alekseenko", 
                    journal: "Small", 
                    year: "2025", 
                    links: [ 
                        { type: "PDF", url: "/assets/pdfs/Catalyst/2025_Small.pdf" }, 
                        { type: "DOI", url: "https://doi.org/10.1002/smll.202510144" } 
                    ] 
                },
                { 
                    title: "Vacuum-free arc synthesis and characterization of crystalline molybdenum borides as instrumental material", 
                    authors: "Yu. Vassilyeva, Yu. Neklya, M. Lukanov, A. Kvashnin, A. Pak", 
                    journal: "Thermal Science and Engineering Progress", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/Functional_Materials/2025_vacuum_free_arc.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1016/j.tsep.2025.104134" }
                    ]
                },
                { 
                    title: "Charge density waves and structural phase transition in the high-𝑇𝑐 superconducting LaH10 quantum crystal", 
                    authors: "C. Tantardini, A.G. Kvashnin, M. Giantomassi, M. Iliaš, B.I. Yakobson, R.J. Hemley, X. Gonze", 
                    journal: "Physical Review B", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_charge_density.pdf" },
                        { type: "DOI", url: "https://journals.aps.org/prb/abstract/10.1103/c7w9-7tgy" }
                    ]
                },
                { 
                    title: "Encapsulated Nickel Nanowires Inside Plasma-treated Single-Walled Carbon Nanotubes for Urea Oxidation", 
                    authors: "A.R. Vildanova, A.E. Goldt, S.V. Porokhin, A.G. Kvashnin, V.S. Baidyshev, I.V. Chepkasov, F.S. Fedorov, K.A. Litvintseva, A.V. Lalov, V.A. Dmitrieva, M.M. Tepliakova, A.G. Nasibulin", 
                    journal: "Small", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_ni_nanowires.pdf" },
                        { type: "DOI", url: "https://onlinelibrary.wiley.com/doi/10.1002/smll.202507040" }
                    ]
                },
                { 
                    title: "Designing high-efficiency cryogenic regenerators: The role of microstructure and geometry in magnetocaloric cooling", 
                    authors: "D.Yu. Karpenkov, R.A. Makarin, C. Tantardini, A.G. Kvashnin, A.Yu. Karpenkov, E.V. Argunov, T.A. Sviridova, T.B. Shapaeva, M.V. Zheleznyi", 
                    journal: "Journal of Alloys and Compounds", 
                    year: "2025", 
                    links: [
                        { type: "DOI", url: "https://doi.org/10.1016/j.jallcom.2025.183808" }
                    ] 
                },
                { 
                    title: "Tuning of Mechanical Properties of doped PbTe-based Thermoelectric Material Driven by Intrinsic Defects", 
                    authors: "I.V. Chepkasov, A.D. Radina, V.S. Baidyshev, M. Polovinkin, N. Rybin, A. Shapeev, A.A. Krikorov, A.R. Oganov, Z. Dashevsky, D.G. Kvashnin, A.G. Kvashnin", 
                    journal: "Journal of Materials Chemistry A", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/Functional_Materials/2025_tuning_of_mechanical.pdf" },
                        { type: "DOI", url: "https://pubs.rsc.org/en/content/articlelanding/2025/ta/d5ta00823a" }
                    ]
                },
                { 
                    title: "SbIV, an Unusual Player in 2D Spintronic Devices", 
                    authors: "C. Tantardini, M. Azizi, T. Altalhi, A.G. Kvashnin, A. Filippetti, C. Gatti, B.I. Yakobson, X. Gonze", 
                    journal: "ACS Nano", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_sbiv.pdf" },
                        { type: "DOI", url: "https://pubs.acs.org/doi/10.1021/acsnano.5c05027?ref=pdf" }
                    ]
                },
                { 
                    title: "Discovery of chemically modified higher tungsten boride by means of hybrid GNN/DFT approach", 
                    authors: "N.A. Matsokin, R.A. Eremin, A.A. Kuznetsova, I.S. Humonen, A.V. Krautsou, V.D. Lazarev, Y.Z. Vassilyeva, A.Ya. Pak, S.A. Budennyy, A.G. Kvashnin, A.A. Osiptsov", 
                    journal: "npj Computational Materials", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/Functional_Materials/2025_discovery_of_chemically.pdf" },
                        { type: "DOI", url: "https://www.nature.com/articles/s41524-025-01628-z" }
                    ]
                },
                { 
                    title: "Polyaromatic hydrocarbons as prospective anode materials for metal ion battery", 
                    authors: "I.V Chepkasov, V.S Baidyshev, A.G Kvashnin", 
                    journal: "Journal of Energy Storage", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_JES.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S2352152X25015440?via%3Dihub" }
                    ]
                },
                { 
                    title: "Adsorption properties of crystalline and amorphous PdIr nanoparticles. A systematic first-principles study", 
                    authors: "I.V. Chepkasov, V.S. Baidyshev, A.V. Iosimovska, I.S. Zamulin, A.G. Kvashnin", 
                    journal: "Journal of Catalysis", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_Journal_of_Catalysis.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0021951725001678?via%3Dihub" }
                    ]
                },
                { 
                    title: "Synthesis of high-entropy Ti-Zr-Nb-Hf-Ta carbides and carbonitrides in high-speed arc discharge plasma jet", 
                    authors: "D.S. Nikitin, I.I. Shanenkov, A.R. Nassyrbayev, A.A. Sivkov, V.S. Baidyshev, Yu.A. Kvashnina, N.A. Matsokin, A.Ya. Pak, A.G. Kvashnin", 
                    journal: "Journal of Alloys and Compounds", 
                    year: "2025", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2025_synthesis_ti_zr_nb_hf_ta.pdf" },
                        { type: "DOI", url: "https://alexanderkvashnin.github.io/assets/pdfs/all_publications/2025_synthesis_ti_zr_nb_hf_ta.pdf" }
                    ]
                },
                { 
                    title: "Physically intuitive anisotropic model of hardness", 
                    authors: "F.N. Jalolov and A.G. Kvashnin", 
                    journal: "Physical Review Materials", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_physically_intuitive.pdf" },
                        { type: "DOI", url: "https://journals.aps.org/prmaterials/abstract/10.1103/PhysRevMaterials.8.123601" }
                    ]
                },
                { 
                    title: "Melting simulations of high-entropy carbonitrides by deep learning potentials", 
                    authors: "V.S. Baidyshev, C. Tantardini, A.G. Kvashnin", 
                    journal: "Scientific Reports", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_melting_simulations.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1038/s41598-024-78377-4" }
                    ]
                },
                { 
                    title: "Material hardness descriptor derived by symbolic regression", 
                    authors: "C. Tantardini, H.A. Zakaryan, Z.-K. Han, T. Altalhi, S.V. Levchenko, A.G. Kvashnin, B.I. Yakobson", 
                    journal: "Journal of Computational Science", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_material_hardness_descriptor.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/pii/S1877750324001959?via%3Dihub" }
                    ]
                },
                { 
                    title: "Chemical bonding within AIIIBVI materials under uniaxial compression", 
                    authors: "R.S. Stepanov, A.D. Radina, C. Tantardini, A.G. Kvashnin, A.V. Kolobov", 
                    journal: "Physical Chemistry Chemical Physics", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_chemical_bonding_stepanov.pdf" },
                        { type: "DOI", url: "https://pubs.rsc.org/en/content/articlelanding/2024/cp/d4cp00937a" }
                    ]
                },
                { 
                    title: "Theoretical study of adsorption properties and CO oxidation reaction on surfaces of higher tungsten boride", 
                    authors: "A.D. Radina, V.S. Baidyshev, I.V. Chepkasov, N.A. Matsokin, T. Altalhi, B.I. Yakobson, A.G. Kvashnin", 
                    journal: "Scientific Reports", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_theoretical_study_of_adsorption.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1038/s41598-024-63676-7" }
                    ]
                },
                { 
                    title: "Photocatalytic H2 generation and CO2 reduction by WB5-x cocatalyst of TiO2 catalyst", 
                    authors: "A.Yu. Kurenkova, A.D. Radina, V.S. Baidyshev, P.V. Povalyaev, E.E. Aidakov, E.Yu. Gerasimov, D.D. Mishchenko, A.V. Zhurenok, A.Ya. Pak, E.A. Kozlova, A.G. Kvashnin", 
                    journal: "Applied Surface Science", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_photocatalytic.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0169433224008080?via%3Dihub" }
                    ]
                },
                { 
                    title: "Mechanical Properties of Single and Polycrystalline Solids from Machine Learning", 
                    authors: "F.N. Jalolov, E.V. Podryabinkin, A.R. Oganov, A.V. Shapeev, A.G. Kvashnin", 
                    journal: "Advanced Theory and Simulations", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_mechanical_properties.pdf" },
                        { type: "DOI", url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adts.202301171" }
                    ]
                },
                { 
                    title: "Structure-driven tuning of catalytic properties of core–shell nanostructures", 
                    authors: "I.V. Chepkasov, A.D. Radina, A.G. Kvashnin", 
                    journal: "Nanoscale", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_nanoscale_str.pdf" },
                        { type: "DOI", url: "https://pubs.rsc.org/en/content/articlelanding/2024/nr/d3nr06194a" }
                    ]
                },
                { 
                    title: "Origin of brittle behavior of doped PbTe-based thermoelectric materials", 
                    authors: "I.V. Chepkasov, A.G. Kvashnin, A.D. Radina, N.A. Matsokin, F.N. Jalolov, D.G. Kvashnin, A.R. Oganov, Z. Dashevsky", 
                    journal: "Applied Physics Letters", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_apl_pb_te.pdf" },
                        { type: "DOI", url: "https://pubs.aip.org/aip/apl/article-abstract/124/2/022104/2932948/Origin-of-brittle-behavior-of-doped-PbTe-based?redirectedFrom=fulltext" }
                    ]
                },
                { 
                    title: "Synthesis and Characterization of Niobium Carbide Thin Films on Diamond Surface for Superconductive Application", 
                    authors: "R.A. Khmelnitsky, V.P. Martovitsky, J.V. Bondareva, A.I. Kolbatova, N. Titova, G.N. Goltsman, F.S. Fedorov, A.V. Egorov, N.A. Matsokin, A.G. Kvashnin, D.G. Kvashnin, S.A. Evlashin", 
                    journal: "Journal of Alloys and Compounds", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_NbC_site.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0925838823045693?via%3Dihub" }
                    ]
                },
                { 
                    title: "Generating and grading 34 optimised norm-conserving Vanderbilt pseudopotentials for actinides and super-heavy elements in the PseudoDojo", 
                    authors: "С. Tantardini, M. Iliaš, M. Giantomassi, A.G. Kvashnin, V. Pershina, X. Gonze", 
                    journal: "Computer Physics Communications", 
                    year: "2024", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_generating_and_grading.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/pii/S0010465523003478" }
                    ]
                },
                { 
                    title: "Tuning the surface properties of AuPd nanoparticles for adsorption of O and CO", 
                    authors: "I.V. Chepkasov, I.S. Zamulin, V.S. Baidyshev, A.G. Kvashnin", 
                    journal: "Physical Chemistry Chemical Physics", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2024_PCCP_AuPd.pdf" },
                        { type: "DOI", url: "https://pubs.rsc.org/en/content/articlelanding/2023/cp/d3cp03213b" }
                    ]
                },
                { 
                    title: "Structure-driven tuning of O and CO adsorption on AuCu nanoparticles. A DFT Study", 
                    authors: "I.V. Chepkasov, V.S. Baidyshev, A.G. Kvashnin", 
                    journal: "Physical Review B", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_PRB.pdf" },
                        { type: "DOI", url: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.108.205414" }
                    ]
                },
                { 
                    title: "Non-Fermi-Liquid Behavior of Superconducting SnH4", 
                    authors: "I.A. Troyan, D.V. Semenok, A.G. Ivanova, A.V. Sadakov, D. Zhou, A.G. Kvashnin, I.A. Kruglov, O.A. Sobolevskiy, M.V. Lyubutina, T. Helm, S.W. Tozer, M. Bykov, A.F. Goncharov, V.M. Pudalov, I.S. Lyubutin", 
                    journal: "Advanced Science", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_SnH4.pdf"},
                        { type: "DOI", url: "https://doi.org/10.1002/advs.202303622"}
                    ] 
                },
                { 
                    title: "Cluster structure of ultrahard fullerite revealed by Raman spectroscopy", 
                    authors: "F. Khorobrykh, S. Klimin, B. Kulnitskiy, F.N. Jalolov, A.G. Kvashnin, A. Eliseev, A. Kirichenko, V. Prenas, V. Denisov, N. Mel'nik, P. Sorokin, M. Popov", 
                    journal: "Carbon", 
                    year: "2023", 
                    links: [
                        { type: "DOI", url: "https://doi.org/10.1016/j.carbon.2023.118314"}
                           ] 
                },
                { 
                    title: "Ionic Conductivity of Lithium Phosphides", 
                    authors: "A.P. Maltsev, I.V. Chepkasov, A.G. Kvashnin, and A.R. Oganov", 
                    journal: "Crystals", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_crystals_ionic_conductivity_of_lithium_phosphides.pdf" },
                        { type: "DOI", url: "https://doi.org/10.3390/cryst13050756" }
                    ]
                },
                { 
                    title: "Electronic Properties of Functionalized Diamanes for Field-Emission Displays", 
                    authors: "C. Tantardini, A.G. Kvashnin, M. Azizi, X. Gonze, C. Gatti, T. Altalhi, B.I. Yakobson", 
                    journal: "ACS Applied Materials & Interfaces", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_electronic_prop.pdf" },
                        { type: "DOI", url: "https://pubs.acs.org/doi/10.1021/acsami.3c01536?ref=PDF" }
                    ]
                },
                { 
                    title: "Surface Tamm States of 2–5 nm Nanodiamond via Raman Spectroscopy", 
                    authors: "M. Popov, F. Khorobrykh, S. Klimin, V. Churkin, D. Ovsyannikov, A. Kvashnin", 
                    journal: "Nanomaterials", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_nanomaterials.pdf" },
                        { type: "DOI", url: "https://www.mdpi.com/2079-4991/13/4/696" }
                    ]
                },
                { 
                    title: "Machine learning-Driven Synthesis of TiZrNbHfTaC5 High-Entropy Carbide", 
                    authors: "A.Ya. Pak, v. Sotskov, A.A. Gumovskaya, Yu.Z. Vassilyeva, Z.S. Bolatova, Yu.A. Kvashnina, G.Ya. Mamontov, A.V. Shapeev, A.G. Kvashnin", 
                    journal: "npj Computational Materials", 
                    year: "2023", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2023_ml_driven_synthesis.pdf" },
                        { type: "DOI", url: "https://doi.org/10.1038/s41524-022-00955-9" }
                    ]
                },
                { 
                    title: "Ultra-Low Thermal Conductivity of Moiré Diamanes", 
                    authors: "S. Chowdhury, V.A. Demin, L.A. Chernozatonskii, A.G. Kvashnin", 
                    journal: "Membranes", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_ultra_low_thermal.pdf" },
                        { type: "DOI", url: "https://www.mdpi.com/2077-0375/12/10/925" }
                    ]
                },
                { 
                    title: "Cu–Au nanoparticles produced by the aggregation of gas-phase metal atoms for CO oxidation", 
                    authors: "I.V. Chepkasov, V.S. Baidyshev, A.A. Golubnichiy, I.S. Zamulin, A.G. Kvashnin, S.M. Kozlov", 
                    journal: "Aggregate", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_cu_au.pdf" },
                        { type: "DOI", url: "https://onlinelibrary.wiley.com/doi/10.1002/agt2.273" }
                    ]
                },
                { 
                    title: "Effect of magnetic impurities on superconductivity in LaH10", 
                    authors: "D.V. Semenok, I.A. Troyan, A.V. Sadakov, D. Zhou, M. Galasso, A.G. Kvashnin, I.A. Kruglov, A.A. Bykov, K.Y. Terent'ev, A.V. Cherepahin, O.A. Sobolevskiy, K.S. Pervakov, A.Yu. Seregin, T. Helm, T. Förster, A.D. Grockowiak, S.W. Tozer, Y. Nakamoto, K. Shimizu, V.M. Pudalov, I.S. Lyubutin, A.R. Oganov", 
                    journal: "Advanced Materials", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_effect_of_magnetic.pdf" },
                        { type: "DOI", url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202204038" }
                    ]
                },
                { 
                    title: "Large-Scale Synthesis and Applications of Hafnium–Tantalum Carbides", 
                    authors: "A.G. Kvashnin, D.S. Nikitin, I.I. Shanenkov, I.V. Chepkasov, Yu.A. Kvashnina, A. Nassyrbayev, A.A. Sivkov, Z. Bolatova, A.Ya. Pak", 
                    journal: "Advanced Functional Materials", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_large_scale_synthesis_and_applications_of_hafnium_tantalum.pdf" },
                        { type: "DOI", url: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.202206289" }
                    ]
                },
                { 
                    title: "Crystal Structure Evolution of Fluorine Under High Pressure", 
                    authors: "C. Tantardini, F.N. Jalolov, A.G. Kvashnin", 
                    journal: "Journal of Physical Chemistry C", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_crystal_structure_wvolution_of_fluorine.pdf" },
                        { type: "DOI", url: "https://pubs.acs.org/doi/10.1021/acs.jpcc.2c02213?ref=PDF" }
                    ]
                },
                { 
                    title: "Sr-Doped Molecular Hydrogen: Synthesis and Properties of SrH22", 
                    authors: "D.V. Semenok, W. Chen, X. Huang, D. Zhou, I.A. Kruglov, A.B. Mazitov, M. Galasso, C. Tantardini, X. Gonze, A.G. Kvashnin, A.R. Oganov, T. Cui", 
                    journal: "Advanced Materials", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_sr_doped_superionic.pdf" },
                        { type: "DOI", url: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adma.202200924" }
                    ]
                },
                { 
                    title: "High-temperature superconductivity in hydrides", 
                    authors: "I.A. Trojan, D.V. Semenok, A.G. Ivanova, A.G. Kvashnin, D. Zhou, A.V. Sadakov, O.A. Sobolevsky, V.M. Pudalov, I.S. Lyubutin, A.R. Oganov", 
                    journal: "Physics-Uspekhi", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_high_temperature_superconductivity.pdf" },
                        { type: "DOI", url: "https://link.springer.com/article/10.1007/s10948-022-06148-1" }
                    ]
                },
                { 
                    title: "Efficient Synthesis of WB5-x-WB2 Powders with Selectivity for WB5-x Content", 
                    authors: "A.Ya. Pak, D.V. Rybkovskiy, Yu.Z. Vassilyeva, E.N. Kolobova, A.V. Filimonenko, A.G. Kvashnin", 
                    journal: "Inorganic Chemistry", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/Higher_Tungtsen_Boride/2021_synthesis_wb5x.pdf" },
                        { type: "DOI", url: "https://pubs.acs.org/doi/10.1021/acs.inorgchem.1c03880?ref=PDF" }
                    ]
                },
                { 
                    title: "Computational Design of Gas Sensors Based on V3S4 Monolayer", 
                    authors: "I.V. Chepkasov, E.V. Sukhanova, A.G. Kvashnin, H.A. Zakaryan, M.A. Aghamalyan, Y.Sh. Mamasakhlisov, A.M. Manakhov, Z.I. Popov, D.G. Kvashnin", 
                    journal: "Nanomaterials", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_сomputational_ design_of_gas_sensors.pdf" },
                        { type: "DOI", url: "https://www.mdpi.com/2079-4991/12/5/774" }
                    ]
                },
                { 
                    title: "2D-Mo3S4 phase as promising contact for MoS2", 
                    authors: "E.V. Sukhanova, A.G. Kvashnin, L.A. Bereznikova, H.A. Zakaryan, M.A. Aghamalyan, D.G. Kvashnin, Z.I. Popov", 
                    journal: "Applied Surface Science", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_2d_mo3s4.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0169433222005414?via%3Dihub" }
                    ]
                },
                { 
                    title: "Map of Two-Dimensional Tungsten Chalcogenide Compounds (W–S, W–Se, W–Te) Based on USPEX Evolutionary Search", 
                    authors: "E.V. Sukhanova, A.G. Kvashnin, M.A. Agamalyan, H.A. Zakaryan, Z.I. Popov", 
                    journal: "JETP Letters", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_map_of_two_dimensional_tingsten_chalcogenide.pdf" },
                        { type: "DOI", url: "https://link.springer.com/article/10.1134/S0021364022100162" }
                    ]
                },
                { 
                    title: "Nanohardness from First Principles with Active Learning on Atomic Environments", 
                    authors: "E.V. Podryabinkin, A.G. Kvashnin, M. Asgarpour, I.I. Maslenikov, D.A. Ovsyannikov, P.B. Sorokin, M.Yu Popov, A.V. Shapeev", 
                    journal: "Journal of Chemical Theory and Computation", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_nanohardness.pdf" },
                        { type: "DOI", url: "https://pubs.acs.org/doi/10.1021/acs.jctc.1c00783?ref=PDF" }
                    ]
                },
                { 
                    title: "Diamane quasicrystals", 
                    authors: "L.A. Chernozatonskii, V.A. Demin, A.G. Kvashnin, D.G. Kvashnin", 
                    journal: "Applied Surface Science", 
                    year: "2022", 
                    links: [
                        { type: "PDF", url: "/assets/pdfs/all_publications/2022_diamane_qasicrystals.pdf" },
                        { type: "DOI", url: "https://www.sciencedirect.com/science/article/abs/pii/S0169433221024144?via%3Dihub" }
                    ]
                }
    ];
}
// ===== VIDEO FUNCTIONS =====
function initializeVideos() {
    const videoGrid = document.querySelector(".video-grid");
    if (!videoGrid) return;

    videoGrid.innerHTML = videoData.map((video, index) => {
        const title = localizedField('videos', index, 'title', video.title);
        const thumbnail = video.preview
            ? `<img src="${video.preview}" alt="" class="video-thumbnail" loading="lazy" decoding="async">`
            : '<span class="video-thumbnail video-thumbnail-placeholder" aria-hidden="true"></span>';

        return `<div class="video-item">
            <div class="video-preview">
                <a href="${video.url}" target="_blank" rel="noopener" class="video-link" aria-label="${title}">
                    ${thumbnail}
                    <div class="video-play-button" aria-hidden="true">
                        <svg width="64" height="64" viewBox="0 0 64 64">
                            <circle cx="32" cy="32" r="30" fill="rgba(0,0,0,0.7)"/>
                            <polygon points="24,20 24,44 44,32" fill="white"/>
                        </svg>
                    </div>
                </a>
            </div>

            <div class="video-info">
                <h3>${title}</h3>
                <p class="video-description">${localizedField('videos', index, 'description', video.description)}</p>

                <div class="video-meta">
                    ${video.duration ? `<span class="video-duration">${video.duration}</span>` : ''}
                    <span class="video-date">${localizedField('videos', index, 'date', video.date)}</span>
                </div>

                <a href="${video.url}" target="_blank" rel="noopener" class="watch-btn">
                    ${localizedText('dynamic.watch', 'Watch')} (${localizedField('videos', index, 'source', video.source)})
                </a>
            </div>
        </div>`;
    }).join('');
}

// ===== MODAL FUNCTIONS =====
document.addEventListener('DOMContentLoaded', function() {
    const closeButtons = document.querySelectorAll('.close');
    const modals = document.querySelectorAll('.modal');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', closeTeamModal);
    });

    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) closeTeamModal();
        });
    });

    document.addEventListener('keydown', (event) => {
        const modal = document.getElementById('teamModal');
        if (!modal || modal.getAttribute('aria-hidden') === 'true') return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeTeamModal();
            return;
        }

        if (event.key !== 'Tab') return;
        const focusable = [...modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')]
            .filter(element => !element.hasAttribute('disabled'));
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
});
