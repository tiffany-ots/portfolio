export const portfolioData = {
  personal: {
    name: "OMAM Tiffany Servane",
    title: "Ingénieur logiciel | Développeuse Frontend",
    bio: "Passionnée par le développement web et la création d'interfaces utilisateur intuitives, je transforme les idées en expériences digitales efficaces et esthétiques.",
    email: "tiffany.omam@example.com",
    cvLink: "https://onedrive.live.com/?ls=true&cid=C027C7B8BC3298BD&id=C027C7B8BC3298BD%21sa1d0da06555f4d8d9716b5cf058cdd1d&parId=root&o=OneUp", 
    avatar: "https://i.postimg.cc/XN5CN3Fq/Snapchat-1214817299.jpg"
  },
   skills: [
    "HTML", "CSS", "JavaScript", "React", "Vue.js", 
    "Node.js", "Git", "GitHub", "UI/UX design", "Responsive design"
  ],
    
  projects: [
    {
      id: 1,
      title: "Application E-commerce React",
      description: "Développement d'une plateforme e-commerce complète avec React et Node.js. Interface utilisateur moderne avec panier, gestion des commandes et paiement sécurisé. Utilisation de Redux pour la gestion d'état et intégration d'une API REST.",
      technologies: ["React", "Redux", "Node.js", "MongoDB"],
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600",
      githubLink: "#", // À remplacer par le lien GitHub réel
      featured: true
    },
    {
      id: 2,
      title: "Dashboard Analytics Vue.js",
      description: "Création d'un tableau de bord interactif pour l'analyse de données avec Vue.js et Chart.js. Interface responsive avec filtres avancés, visualisations graphiques dynamiques et export de rapports PDF.",
      technologies: ["Vue.js", "Chart.js", "Tailwind CSS", "API REST"],
      image: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600",
      githubLink: "#", // À remplacer par le lien GitHub réel
      featured: true
    },
    {
      id: 3,
      title: "Site Web Corporate",
      description: "Refonte complète d'un site web d'entreprise avec un design moderne et responsive. Optimisation SEO, intégration CMS, formulaires de contact avancés et animations CSS pour une meilleure expérience utilisateur.",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      githubLink: "https://github.com/tiffany-ots/site-dev", // À remplacer par le lien GitHub réel
      featured: false
    }
  ],
  
  experience: [
    {
      id: 1,
      title: "Stagiaire au service informatique",
      company: "TRADEX S.A",
      period: "fev 2025 - Présent",
      description: "Développement d'applications web et optimisation des performances.",
      type: "work"
    },
    {
      id: 2,
      title: "Stagiaire au service informatique",
      company: "Matrix Telecom",
      period: "juil 2022 - sept 2022",
      description: "Responsable de l'enseble des stagiaire du département informatique et charger d'étude d'un projet.",
      type: "work"
    },
    {
      id: 3,
      title: "Stagiare en QHSE",
      company: "Neptune Oil",
      period: "juil 2021 - sept 2021",
      description: "charger du respect des normes HSE dans tous les sites de l'entreprise",
      type: "work"
    },
    {
      id: 4,
      title: "Diplome d'ingénieur logiciel ",
      company: "Ecole Nationale Supérieur polytechnique de Douala",
      period: "2020 - 2025",
      description: "Spécialisation en développement web et génie logiciel. Mention Très Bien.",
      type: "education"
    }
  ],
  
  social: {
    linkedin: "https://linkedin.com/in/tiffany-omam",
    github: "https://github.com/tiffany-ots",
    email: "tiffanyomam1@gmail.com"
  }
};