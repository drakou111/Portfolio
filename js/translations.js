const translations = {
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",

    about_title: "About Me",
    about_intro: `Hi, I'm Samuel Potvin — a coder in Québec passionate about software development. My main interests are in algorithmic thinking — given a problem, I enjoy figuring out the most effective way to solve it. I'm also drawn to simulation and data visualization, being able to understand a problem from all sides.<br><br> Outside of that, I also enjoy things like game development, web development and mobile development.`,

    projects_title: "Projects",

    skills_title: "Skills",
    skills_intro: "Here are some of my most notable skills. The bar indicates my experience level, and the heart icons signifies the languages that I love working with the most.",
    skills_subtitle: "But also...",

    contact_title: "Contact",
    contact_intro: "Here are some of my informations:",

    contact_btn_email: "Email Me",
    contact_btn_github: "GitHub",
    contact_btn_linkedin: "LinkedIn",
    contact_btn_youtube: "YouTube",
    contact_btn_kofi: "Ko-fi",

    proj_packorithm_title: "Packorithm",
    proj_packorithm_type: "Personal Project 👤",
    proj_packorithm_desc: `A Java program that explores different strategies for packing polycubes into various regions. This passion project reflects my interest in algorithms and spatial problem-solving.`,

    proj_polycube_title: "Polycube Explorer",
    proj_polycube_type: "Personal Project 👤",
    proj_polycube_desc: `An interactive React-based website for visualizing and experimenting with solutions to polycube packing problems. Many of the solutions shown are generated from Packorithm.`,

    proj_collateral_title: "Collateral Damage",
    proj_collateral_type: "Team Project 👥",
    proj_collateral_desc: `A Unity game developed by a four-person team where players launch opponents off the stage while dynamically altering the battlefield. Built during a semester-long course project.`,

    proj_revolvair_title: "RevolvAir Website",
    proj_revolvair_type: "Team Project 👥",
    proj_revolvair_desc: `A public resource website to help Québec citizens understand indoor and outdoor air quality. Developed collaboratively by a team of interns.`,

    proj_mgm_title: "MGM (Minecraft Gradient Maker)",
    proj_mgm_type: "Personal Project 👤",
    proj_mgm_desc: `A lightweight Java tool for generating gradients using Minecraft blocks based on customizable options. Related tools (MBS, OMF, mc-tunic) are available on my GitHub.`,

    link_packorithm_website: "View Website",
    link_packorithm_github: "View on GitHub",
    link_polycube_website: "View Website",
    link_collateral_itchio: "View Itch.io Page",
    link_revolvair_website: "View Website",
    link_mgm_github: "View on GitHub",
    link_mgm_mbs: "View MBS (Momentum Block Shuffler) on GitHub",
    link_mgm_omf: "View OMF (Optimal Momentum Finder) on GitHub",
    link_mgm_tunic: "View mc-tunic Website"
  },

  fr: {
    nav_about: "À propos",
    nav_projects: "Projets",
    nav_skills: "Compétences",
    nav_contact: "Contact",

    about_title: "À propos",
    about_intro: `Bonjour — je suis Samuel Potvin, développeur au Québec passionné par le développement logiciel. Mes principaux centres d'intérêt sont la pensée algorithmique — face à un problème, j'aime trouver la manière la plus efficace de le résoudre. Je suis aussi attiré par la simulation et la visualisation des données pour mieux comprendre un problème sous tous ses angles.<br><br>En dehors de cela, j'apprécie le développement de jeux, web et mobile.`,

    projects_title: "Projets",
    skills_title: "Compétences",
    skills_intro: "Voici quelques-unes de mes compétences les plus notables. La barre représente mon expérience, et l'icône en forme de coeur indique les langages que je préfère utiliser.",
    skills_subtitle: "Mais aussi...",

    contact_title: "Contact",
    contact_intro: "Voici quelques-unes de mes informations :",

    contact_btn_email: "Envoyer un e-mail",
    contact_btn_github: "GitHub",
    contact_btn_linkedin: "LinkedIn",
    contact_btn_youtube: "YouTube",
    contact_btn_kofi: "Ko-fi",

    proj_packorithm_title: "Packorithm",
    proj_packorithm_type: "Projet personnel 👤",
    proj_packorithm_desc: `Un programme Java qui explore différentes stratégies pour empaqueter des polycubes dans diverses régions. Ce projet personnel reflète mon intérêt pour les algorithmes et la résolution spatiale.`,
    proj_polycube_title: "Polycube Explorer",
    proj_polycube_type: "Projet personnel 👤",
    proj_polycube_desc: `Un site interactif en React pour visualiser et expérimenter des solutions aux problèmes d'empaquetage de polycubes. Beaucoup des solutions affichées proviennent de Packorithm.`,
    proj_collateral_title: "Collateral Damage",
    proj_collateral_type: "Projet d'équipe 👥",
    proj_collateral_desc: `Un jeu Unity développé par une équipe de quatre personnes où les joueurs doivent éjecter leurs adversaires tout en modifiant le terrain. Développé dans le cadre d'un projet de semestre.`,
    proj_revolvair_title: "Site RevolvAir",
    proj_revolvair_type: "Projet d'équipe 👥",
    proj_revolvair_desc: `Un site ressource pour aider les citoyens du Québec à mieux comprendre la qualité de l'air intérieur et extérieur. Développé en collaboration par une équipe de stagiaires.`,
    proj_mgm_title: "MGM (Minecraft Gradient Maker)",
    proj_mgm_type: "Projet personnel 👤",
    proj_mgm_desc: `Un outil Java léger pour générer des dégradés à partir de blocs Minecraft selon des options personnalisables. Des outils similaires (MBS, OMF, mc-tunic) sont disponibles sur mon GitHub.`,
    link_packorithm_website: "Voir le site",
    link_packorithm_github: "Voir sur GitHub",
    link_polycube_website: "Voir le site",
    link_collateral_itchio: "Voir la page Itch.io",
    link_revolvair_website: "Voir le site",
    link_mgm_github: "Voir sur GitHub",
    link_mgm_mbs: "Voir MBS (Momentum Block Shuffler) sur GitHub",
    link_mgm_omf: "Voir OMF (Optimal Momentum Finder) sur GitHub",
    link_mgm_tunic: "Voir le site mc-tunic"
  }
};

const selectorMap = {
    nav_about: ['#nav_about'],
    nav_projects: ['#nav_projects'],
    nav_skills: ['#nav_skills'],
    nav_contact: ['#nav_contact'],

    about_title: ['#about h2'],
    about_intro: ['#about .about-container p'],

    projects_title: ['#projects h2'],

    skills_title: ['#skills h2'],
    skills_intro: ['#skills > p'],
    skills_subtitle: ['.skills-subtitle'],

    contact_title: ['#contact h2'],
    contact_intro: ['#contact > p'],

    proj_packorithm_title: ['#proj_packorithm_title'],
    proj_packorithm_type: ['#proj_packorithm_type'],
    proj_packorithm_desc: ['#proj_packorithm_desc'],

    proj_polycube_title: ['#proj_polycube_title'],
    proj_polycube_type: ['#proj_polycube_type'],
    proj_polycube_desc: ['#proj_polycube_desc'],

    proj_collateral_title: ['#proj_collateral_title'],
    proj_collateral_type: ['#proj_collateral_type'],
    proj_collateral_desc: ['#proj_collateral_desc'],

    proj_revolvair_title: ['#proj_revolvair_title'],
    proj_revolvair_type: ['#proj_revolvair_type'],
    proj_revolvair_desc: ['#proj_revolvair_desc'],

    proj_mgm_title: ['#proj_mgm_title'],
    proj_mgm_type: ['#proj_mgm_type'],
    proj_mgm_desc: ['#proj_mgm_desc'],
  
    link_packorithm_website: ['#link_packorithm_website'],
    link_packorithm_github: ['#link_packorithm_github'],
    link_polycube_website: ['#link_polycube_website'],
    link_collateral_itchio: ['#link_collateral_itchio'],
    link_revolvair_website: ['#link_revolvair_website'],
    link_mgm_github: ['#link_mgm_github'],
    link_mgm_mbs: ['#link_mgm_mbs'],
    link_mgm_omf: ['#link_mgm_omf'],
    link_mgm_tunic: ['#link_mgm_tunic'],
};

const contactButtonsSelector = '.contact-buttons button';
const contactButtonKeys = [
  'contact_btn_email',
  'contact_btn_github',
  'contact_btn_linkedin',
  'contact_btn_youtube',
  'contact_btn_kofi'
];

function applyTranslationsByIdOrSelector(lang = 'en') {
  const dict = translations[lang] || {};
  const fallback = translations.en || {};
  const merged = { ...fallback, ...dict };

  Object.keys(selectorMap).forEach(key => {
    const selectors = selectorMap[key];
    const text = merged[key];
    if (!text) return;
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.innerHTML = text;
      });
    });
  });

  ['nav_about', 'nav_projects', 'nav_skills', 'nav_contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el && merged[id]) el.textContent = merged[id];
  });

  const btns = Array.from(document.querySelectorAll(contactButtonsSelector));
  btns.forEach((btn, idx) => {
    const key = contactButtonKeys[idx];
    const label = merged[key] || fallback[key] || '';
    if (!label) return;

    let labelSpan = btn.querySelector('.btn-label');
    if (!labelSpan) {
      labelSpan = document.createElement('span');
      labelSpan.className = 'btn-label';
      const nodesToMove = [];
      btn.childNodes.forEach(n => {
        if (n.nodeType === Node.TEXT_NODE) {
          nodesToMove.push(n);
        } else if (n.nodeType === Node.ELEMENT_NODE && n.tagName.toLowerCase() !== 'img') {
          nodesToMove.push(n);
        }
      });
      nodesToMove.forEach(n => { btn.removeChild(n); labelSpan.appendChild(n); });
      btn.appendChild(labelSpan);
    }
    labelSpan.textContent = label;
  });

  document.documentElement.lang = lang;
}

function setLang(lang) {
  const chosen = (translations[lang]) ? lang : 'en';
  applyTranslationsByIdOrSelector(chosen);

  document.querySelectorAll('.lang_btn').forEach(btn => {
    const isActive = btn.id === `lang_${chosen}`;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.classList.toggle('active', isActive);
  });

  try { localStorage.setItem('site-lang', chosen); } catch (e) { }
}

function initLanguage() {
  document.querySelectorAll('.lang_btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = (btn.dataset.lang) ? btn.dataset.lang : (btn.id && btn.id.split('_')[1]);
      if (lang) setLang(lang);
      btn.focus();
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const all = Array.from(document.querySelectorAll('.lang_btn'));
        const i = all.indexOf(btn);
        const next = (e.key === 'ArrowRight') ? (i + 1) % all.length : (i - 1 + all.length) % all.length;
        all[next].focus();
      }
    });
  });

  const saved = (function(){ try { return localStorage.getItem('site-lang'); } catch(e){ return null; } })();
  const browser = (navigator.language || 'en').slice(0,2);
  const start = saved || (translations[browser] ? browser : 'en');
  setLang(start);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguage);
} else {
  initLanguage();
}
