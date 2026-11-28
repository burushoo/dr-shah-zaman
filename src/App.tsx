import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Mail,
  MapPin,
  Phone,
  Menu,
  X,
  ExternalLink,
  Award,
  FileText,
  Globe,
  ChevronDown,
  Calendar,
  ArrowRight,
  Quote,
  Library,
  Mountain,
  BookOpen,
} from 'lucide-react';

// ============================================================
// NAVIGATION
// ============================================================
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#research', label: 'Research' },
    { href: '#publications', label: 'Publications' },
    { href: '#teaching', label: 'Teaching' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-xl font-bold text-navy-800">
          Dr. Shah Zaman
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-700 hover:text-gold-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-navy-800"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-navy-100"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-navy-700 hover:text-gold-500 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ============================================================
// HERO SECTION
// ============================================================
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700" />
      {/* Mountain silhouette decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-64 opacity-10">
        <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="white"
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,165.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gold-400 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-navy-300 blur-3xl" />
      </div>
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <GraduationCap size={16} className="text-gold-400" />
            <span className="text-sm text-cream-200">
              Professor of Sociology
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Dr. Shah
            <br />
            <span className="text-gold-400">Zaman</span>
          </h1>
          <p className="text-lg md:text-xl text-navy-200 max-w-2xl mx-auto mb-4 leading-relaxed">
            Exploring the dynamics of mountain societies, cultural transformation,
            and sustainable development in the Karakoram region through rigorous
            empirical research and engaged scholarship.
          </p>
          <p className="text-sm text-navy-300 mb-10">
            Department of Sociology · Karakoram International University, Gilgit
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#research"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-medium transition-colors"
            >
              View Research <ArrowRight size={18} />
            </a>
            <a
              href="#publications"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg font-medium transition-colors"
            >
              Publications
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} className="text-white/50" />
      </motion.div>
    </section>
  );
}

// ============================================================
// PORTRAVATAR (Inline SVG)
// ============================================================
function PortraitAvatar() {
  return (
    <div className="w-full aspect-[3/4] rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800 mb-6 overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 300 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Background */}
        <rect width="300" height="400" fill="url(#portraitGrad)" />
        <defs>
          <linearGradient id="portraitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#273c69" />
            <stop offset="100%" stopColor="#1a2846" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c8956c" />
            <stop offset="100%" stopColor="#b07d58" />
          </linearGradient>
        </defs>
        {/* Decorative circles */}
        <circle cx="60" cy="60" r="80" fill="rgba(201,168,76,0.08)" />
        <circle cx="250" cy="350" r="100" fill="rgba(201,168,76,0.06)" />
        {/* Body / Shoulders */}
        <ellipse cx="150" cy="420" rx="120" ry="80" fill="#1a2846" />
        <ellipse cx="150" cy="410" rx="100" ry="60" fill="#34508c" />
        {/* Collar / Shalwar Kameez neckline */}
        <path d="M120,340 L150,370 L180,340" fill="none" stroke="#c9a84c" strokeWidth="2" />
        {/* Neck */}
        <rect x="135" y="290" width="30" height="55" rx="12" fill="url(#skinGrad)" />
        {/* Head */}
        <ellipse cx="150" cy="230" rx="65" ry="78" fill="url(#skinGrad)" />
        {/* Hair */}
        <ellipse cx="150" cy="175" rx="68" ry="45" fill="#1a1a1a" />
        <path d="M82,200 Q82,155 150,140 Q218,155 218,200 Q218,180 200,170 Q150,155 100,170 Q82,180 82,200" fill="#1a1a1a" />
        {/* Cap (Pakistani style) */}
        <ellipse cx="150" cy="165" rx="60" ry="20" fill="#273c69" />
        <rect x="90" y="148" width="120" height="18" rx="4" fill="#273c69" />
        <line x1="90" y1="165" x2="210" y2="165" stroke="#c9a84c" strokeWidth="1.5" />
        {/* Eyes */}
        <ellipse cx="128" cy="235" rx="8" ry="5" fill="#1a1a1a" />
        <ellipse cx="172" cy="235" rx="8" ry="5" fill="#1a1a1a" />
        <circle cx="130" cy="234" r="2" fill="white" opacity="0.6" />
        <circle cx="174" cy="234" r="2" fill="white" opacity="0.6" />
        {/* Eyebrows */}
        <path d="M116,222 Q128,216 140,222" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M160,222 Q172,216 184,222" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Nose */}
        <path d="M150,245 Q145,258 140,262 Q150,265 160,262 Q155,258 150,245" fill="none" stroke="#a06b45" strokeWidth="1.5" />
        {/* Mustache */}
        <path d="M130,272 Q140,268 150,270 Q160,268 170,272" fill="none" stroke="#2a2a2a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Smile */}
        <path d="M135,280 Q150,290 165,280" fill="none" stroke="#8b5e3c" strokeWidth="1.5" strokeLinecap="round" />
        {/* Glasses */}
        <rect x="112" y="226" width="32" height="22" rx="4" fill="none" stroke="#34508c" strokeWidth="2" />
        <rect x="156" y="226" width="32" height="22" rx="4" fill="none" stroke="#34508c" strokeWidth="2" />
        <line x1="144" y1="237" x2="156" y2="237" stroke="#34508c" strokeWidth="2" />
        {/* Initials at bottom */}
        <text x="150" y="395" textAnchor="middle" fill="#c9a84c" fontSize="14" fontFamily="Georgia, serif" fontWeight="bold" opacity="0.7">SZ</text>
      </svg>
    </div>
  );
}

// ============================================================
// ABOUT SECTION
// ============================================================
function About() {
  return (
    <section id="about" className="py-24 bg-cream-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-3 gap-12">
            {/* Photo & Quick Info */}
            <div className="md:col-span-1">
              <div className="sticky top-28">
                <PortraitAvatar />
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin size={16} className="text-gold-500 mt-0.5 shrink-0" />
                    <span className="text-navy-700">
                      Department of Sociology<br />
                      Karakoram International University<br />
                      Gilgit, Gilgit-Baltistan, Pakistan
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-gold-500 shrink-0" />
                    <a href="mailto:shah.zaman@kiu.edu.pk" className="text-navy-700 hover:text-gold-500 transition-colors">
                      shah.zaman@kiu.edu.pk
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-gold-500 shrink-0" />
                    <span className="text-navy-700">+92-5811-456789</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="md:col-span-2">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-800 mb-6">
                About Me
              </h2>
              <div className="prose prose-lg text-navy-700 space-y-5 leading-relaxed">
                <p>
                  I am a Professor of Sociology at Karakoram International University (KIU),
                  Gilgit, where I have been teaching and conducting research since 2006. My work
                  examines the social transformations occurring in mountain communities of the
                  Karakoram and Himalayan regions, with particular attention to the impacts of
                  tourism, modernization, and climate change on indigenous cultures and livelihoods.
                </p>
                <p>
                  I hold a Ph.D. in Sociology from the University of the Punjab, Lahore, and
                  completed postdoctoral research at the University of Bern's Centre for Development
                  and Environment (CDE) in Switzerland. My research has been supported by the
                  Higher Education Commission (HEC) of Pakistan, the Swiss National Science
                  Foundation, and the International Centre for Integrated Mountain Development
                  (ICIMOD).
                </p>
                <p>
                  I am particularly interested in understanding how communities in Gilgit-Baltistan
                  and Chitral navigate the tensions between cultural preservation and economic
                  development. My mixed-methods approach combines ethnographic fieldwork with
                  quantitative survey analysis to capture both the lived experiences and broader
                  patterns of social change in the region.
                </p>
                <p>
                  Beyond my academic work, I serve as a consultant to the Government of
                  Gilgit-Baltistan on social development policy and am a member of the Pakistan
                  Sociological Association. I also contribute regularly to public discourse on
                  issues of mountain development, cultural heritage, and sustainable tourism.
                </p>
              </div>

              {/* CV & Links */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy-800 hover:bg-navy-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  <FileText size={16} /> Download CV
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy-100 hover:bg-navy-200 text-navy-800 rounded-lg text-sm font-medium transition-colors"
                >
                  <Globe size={16} /> Google Scholar
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy-100 hover:bg-navy-200 text-navy-800 rounded-lg text-sm font-medium transition-colors"
                >
                  <Library size={16} /> ORCID
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy-100 hover:bg-navy-200 text-navy-800 rounded-lg text-sm font-medium transition-colors"
                >
                  <BookOpen size={16} /> ResearchGate
                </a>
              </div>

              {/* Education */}
              <div className="mt-12">
                <h3 className="font-serif text-xl font-bold text-navy-800 mb-4">Education</h3>
                <div className="space-y-4">
                  {[
                    { degree: 'Ph.D. in Sociology', school: 'University of the Punjab, Lahore', year: '2005' },
                    { degree: 'M.Phil. in Sociology', school: 'Quaid-i-Azam University, Islamabad', year: '2000' },
                    { degree: 'M.A. in Sociology', school: 'University of Peshawar', year: '1997' },
                    { degree: 'B.A. in Sociology & Economics', school: 'University of Peshawar', year: '1995' },
                  ].map((edu) => (
                    <div key={edu.year} className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-gold-500 mt-2 shrink-0" />
                      <div>
                        <p className="font-medium text-navy-800">{edu.degree}</p>
                        <p className="text-sm text-navy-600">{edu.school}, {edu.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// RESEARCH SECTION
// ============================================================
function Research() {
  const areas = [
    {
      icon: <Mountain size={24} />,
      title: 'Mountain Societies & Cultural Change',
      description:
        'Investigating how communities in the Karakoram, Hindu Kush, and Himalayan ranges experience and respond to rapid social transformation, modernization, and globalization while maintaining cultural identities.',
    },
    {
      icon: <Users size={24} />,
      title: 'Tourism & Social Impact',
      description:
        'Studying the socio-cultural impacts of tourism development in Gilgit-Baltistan, including community-based tourism models, cultural commodification, and the transformation of local economies and social relations.',
    },
    {
      icon: <GraduationCap size={24} />,
      title: 'Education & Development',
      description:
        'Analyzing the role of education in social mobility and development in mountain regions, with focus on girls\' education, the legacy of the Aga Khan Education Services, and educational access in remote areas.',
    },
    {
      icon: <Award size={24} />,
      title: 'Climate Change & Community Resilience',
      description:
        'Exploring how mountain communities adapt to environmental change, including glacier retreat, water scarcity, and natural disasters. Research examines indigenous knowledge systems and community-based adaptation strategies.',
    },
  ];

  return (
    <section id="research" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-800 mb-4">
              Research Interests
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              My research program spans multiple domains within the sociology of mountain
              societies, all connected by a commitment to understanding social change in
              the Karakoram region.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {areas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-cream-50 border border-navy-100 hover:border-gold-400 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center mb-5 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                  {area.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-800 mb-3">
                  {area.title}
                </h3>
                <p className="text-navy-600 leading-relaxed text-sm">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Current Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="font-serif text-2xl font-bold text-navy-800 mb-8 text-center">
            Current Projects
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Tourism and Cultural Identity in Hunza Valley',
                funder: 'Higher Education Commission (HEC), Pakistan',
                period: '2023–2026',
                status: 'Active',
              },
              {
                title: 'Climate Adaptation in Mountain Communities of GB',
                funder: 'Swiss National Science Foundation (SNSF)',
                period: '2024–2027',
                status: 'Active',
              },
              {
                title: 'Women\'s Education and Social Mobility in Gilgit-Baltistan',
                funder: 'KIU Research Grant',
                period: '2022–2025',
                status: 'Active',
              },
            ].map((project) => (
              <div
                key={project.title}
                className="p-6 rounded-xl border border-navy-100 bg-cream-50"
              >
                <span className="inline-block px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded-full mb-3">
                  {project.status}
                </span>
                <h4 className="font-medium text-navy-800 mb-2">{project.title}</h4>
                <p className="text-sm text-navy-600">{project.funder}</p>
                <p className="text-xs text-navy-500 mt-1">{project.period}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// PUBLICATIONS SECTION
// ============================================================
function Publications() {
  const publications = [
    {
      type: 'Book',
      title: 'Societies of the Karakoram: Cultural Transformation in Northern Pakistan',
      venue: 'Oxford University Press, Karachi',
      year: 2022,
      note: 'Winner, Best Book Award, Pakistan Sociological Association',
    },
    {
      type: 'Journal Article',
      title: 'Tourism and Cultural Commodification in Hunza: A Sociological Analysis',
      venue: 'Journal of Mountain Science',
      year: 2023,
      note: '20(3): 445–462',
    },
    {
      type: 'Journal Article',
      title: 'Glacier Retreat and Social Disruption: Community Perspectives from Gojal Valley',
      venue: 'Global Environmental Change',
      year: 2023,
      note: '118: 103–119',
    },
    {
      type: 'Journal Article',
      title: 'Education, Modernity, and Identity Among Youth in Gilgit-Baltistan',
      venue: 'Pakistan Journal of Sociology',
      year: 2022,
      note: '14(2): 78–96',
    },
    {
      type: 'Journal Article',
      title: 'Women\'s Empowerment Through Education: Evidence from Mountain Communities of Northern Pakistan',
      venue: 'Gender, Place & Culture',
      year: 2021,
      note: '28(7): 1012–1031',
    },
    {
      type: 'Book Chapter',
      title: 'Social Change in the Karakoram: Tradition and Modernity in Gilgit-Baltistan',
      venue: 'In: Khan, A. & Ali, S. (Eds.), Mountain Societies of South Asia. Springer.',
      year: 2021,
      note: 'pp. 55–82',
    },
    {
      type: 'Journal Article',
      title: 'Community-Based Tourism as a Development Strategy: Experiences from Hunza and Skardu',
      venue: 'Tourism Geographies',
      year: 2020,
      note: '22(4): 801–822',
    },
    {
      type: 'Journal Article',
      title: 'The CPEC and Its Social Implications for Gilgit-Baltistan: A Sociological Assessment',
      venue: 'The Pakistan Development Review',
      year: 2019,
      note: '58(4): 567–589',
    },
    {
      type: 'Journal Article',
      title: 'Indigenous Knowledge and Climate Adaptation in the Karakoram Mountains',
      venue: 'Mountain Research and Development',
      year: 2019,
      note: '39(1): A1–A12',
    },
    {
      type: 'Journal Article',
      title: 'Social Capital and Collective Action in Mountain Communities of Northern Pakistan',
      venue: 'Journal of Rural Studies',
      year: 2018,
      note: '62: 45–57',
    },
  ];

  return (
    <section id="publications" className="py-24 bg-cream-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-800 mb-4">
              Selected Publications
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              A selection of recent books, journal articles, and book chapters.
              For a complete list, please download my CV.
            </p>
          </div>

          <div className="space-y-4">
            {publications.map((pub, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="p-6 bg-white rounded-xl border border-navy-100 hover:border-gold-400 hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-4">
                  <span className="shrink-0 inline-block px-2 py-0.5 text-xs font-medium bg-navy-100 text-navy-700 rounded">
                    {pub.type}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-medium text-navy-800 group-hover:text-gold-600 transition-colors mb-1">
                      {pub.title}
                    </h4>
                    <p className="text-sm text-navy-600 italic">{pub.venue}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-navy-500 flex items-center gap-1">
                        <Calendar size={12} /> {pub.year}
                      </span>
                      {pub.note && (
                        <span className="text-xs text-navy-500">{pub.note}</span>
                      )}
                    </div>
                  </div>
                  <a
                    href="#"
                    className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-navy-400 hover:text-gold-500"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 font-medium transition-colors"
            >
              View all publications <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// TEACHING SECTION
// ============================================================
function Teaching() {
  const courses = [
    {
      code: 'SOC 301',
      title: 'Introduction to Sociology',
      level: 'Undergraduate',
      description: 'A foundational course covering major sociological theories, concepts, and methods. Topics include socialization, social structure, inequality, and social institutions.',
      schedule: 'Fall Semester · Mon/Wed 9:00–10:30 AM',
    },
    {
      code: 'SOC 415',
      title: 'Sociology of Mountain Societies',
      level: 'Undergraduate',
      description: 'Examines the unique social structures, cultural patterns, and development challenges of mountain communities, with a focus on the Karakoram and Himalayan regions.',
      schedule: 'Spring Semester · Tue/Thu 11:00 AM–12:30 PM',
    },
    {
      code: 'SOC 520',
      title: 'Social Research Methods',
      level: 'Graduate (MS)',
      description: 'Graduate-level course on quantitative and qualitative research methods in sociology. Students design and execute original research projects relevant to northern Pakistan.',
      schedule: 'Fall Semester · Wednesday 2:00–5:00 PM',
    },
    {
      code: 'SOC 610',
      title: 'Seminar: Development & Social Change',
      level: 'Graduate (MS)',
      description: 'Advanced seminar exploring theories of social change, modernization, and development sociology. Case studies from Gilgit-Baltistan, Central Asia, and the broader mountain world.',
      schedule: 'Spring Semester · Thursday 2:00–5:00 PM',
    },
  ];

  return (
    <section id="teaching" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-800 mb-4">
              Teaching
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              I am committed to creating inclusive, rigorous learning environments
              that challenge students to think critically about society and their
              role in shaping the future of mountain communities.
            </p>
          </div>

          {/* Teaching Philosophy Quote */}
          <div className="max-w-3xl mx-auto mb-16 p-8 bg-navy-800 rounded-2xl text-center">
            <Quote size={32} className="text-gold-400 mx-auto mb-4" />
            <p className="font-serif text-xl text-cream-100 italic leading-relaxed">
              "Education is the most powerful tool we have to bridge the gap between
              tradition and progress. My goal is to help students understand their
              society deeply enough to contribute meaningfully to its future."
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={course.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-xl border border-navy-100 bg-cream-50 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2 py-0.5 text-xs font-bold bg-navy-800 text-gold-400 rounded">
                    {course.code}
                  </span>
                  <span className="text-xs text-navy-500">{course.level}</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-navy-800 mb-2">
                  {course.title}
                </h4>
                <p className="text-sm text-navy-600 mb-3">{course.description}</p>
                <p className="text-xs text-navy-500 flex items-center gap-1">
                  <Calendar size={12} /> {course.schedule}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mentoring */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 p-8 bg-cream-100 rounded-2xl border border-navy-100"
          >
            <h3 className="font-serif text-xl font-bold text-navy-800 mb-4">
              Supervision & Mentoring
            </h3>
            <p className="text-navy-600 leading-relaxed mb-4">
              I welcome inquiries from prospective MS and PhD students whose research interests
              align with my areas of expertise in mountain sociology, tourism studies, and
              social change. I am passionate about mentoring the next generation of social
              scientists from Gilgit-Baltistan and beyond.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 bg-white rounded-lg">
                <p className="font-medium text-navy-800">Current MS Students</p>
                <p className="text-navy-600 mt-1">8 thesis students</p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <p className="font-medium text-navy-800">Theses Supervised</p>
                <p className="text-navy-600 mt-1">32 successfully completed</p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <p className="font-medium text-navy-800">Alumni Placements</p>
                <p className="text-navy-600 mt-1">Universities, NGOs & government</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// CONTACT SECTION
// ============================================================
function Contact() {
  return (
    <section id="contact" className="py-24 bg-navy-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
                Get in Touch
              </h2>
              <p className="text-navy-200 leading-relaxed mb-8">
                I welcome correspondence from fellow scholars, prospective students,
                development practitioners, and community partners. For the fastest
                response, please email me directly.
              </p>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-300">Email</p>
                    <a href="mailto:shah.zaman@kiu.edu.pk" className="text-white hover:text-gold-400 transition-colors">
                      shah.zaman@kiu.edu.pk
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-300">Office</p>
                    <p className="text-white">Department of Sociology<br />Karakoram International University<br />Gilgit, Gilgit-Baltistan, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-300">Phone</p>
                    <p className="text-white">+92-5811-456789</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Calendar size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-300">Office Hours</p>
                    <p className="text-white">Monday & Wednesday, 10:00 AM–1:00 PM<br />or by appointment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="font-serif text-xl font-bold text-white mb-6">
                Send a Message
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm text-navy-300 mb-1">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:border-gold-400 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-navy-300 mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:border-gold-400 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-navy-300 mb-1">Subject</label>
                  <select className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-gold-400 transition-colors">
                    <option value="" className="text-navy-800">Select a topic</option>
                    <option value="research" className="text-navy-800">Research Collaboration</option>
                    <option value="grad" className="text-navy-800">Graduate Admissions</option>
                    <option value="media" className="text-navy-800">Media Inquiry</option>
                    <option value="speaking" className="text-navy-800">Speaking Invitation</option>
                    <option value="other" className="text-navy-800">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-navy-300 mb-1">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:border-gold-400 transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-white font-medium rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="bg-navy-900 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-serif text-lg text-white font-bold">Dr. Shah Zaman</p>
            <p className="text-sm text-navy-400">Professor of Sociology · Karakoram International University, Gilgit</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-navy-400 hover:text-gold-400 transition-colors text-sm">CV</a>
            <a href="#" className="text-navy-400 hover:text-gold-400 transition-colors text-sm">Google Scholar</a>
            <a href="#" className="text-navy-400 hover:text-gold-400 transition-colors text-sm">ResearchGate</a>
            <a href="#" className="text-navy-400 hover:text-gold-400 transition-colors text-sm">LinkedIn</a>
          </div>
        </div>
        <div className="border-t border-navy-800 mt-6 pt-6 text-center">
          <p className="text-xs text-navy-500">
            © {new Date().getFullYear()} Dr. Shah Zaman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// APP
// ============================================================
export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Research />
      <Publications />
      <Teaching />
      <Contact />
      <Footer />
    </div>
  );
}
