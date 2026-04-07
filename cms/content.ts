
export type Locale = 'en' | 'id';

export interface LandingPageSchema {
  hero: {
    visible: boolean;
    badge: string;
    title: string;
    subtitle: string;
    primaryCTA: string;
    secondaryCTA: string;
    image: string;
    marqueeText: string;
  };
  features: {
    visible: boolean;
    sectionLabel: string;
    sectionTitle: string;
    items: { icon: string; title: string; description: string }[];
    bonusTitle: string;
    bonusDescription: string;
  };
  howItWorks: {
    visible: boolean;
    sectionLabel: string;
    sectionTitle: string;
    items: { stepNumber: number; title: string; description: string }[];
    footerTagline: string;
    footerStats: string[];
  };
  audience: {
    visible: boolean;
    sectionLabel: string;
    sectionTitle: string;
    statLabel: string;
    items: { title: string; description: string; icon?: string }[];
  };
  installGuide: {
    visible: boolean;
    sectionLabel: string;
    sectionTitle: string;
    ctaText: string;
    ios: { label: string; steps: string[]; note: string };
    android: { label: string; steps: string[]; note: string };
    pwaBadge: string;
  };
  cta: {
    visible: boolean;
    title: string;
    description: string;
    buttonText: string;
  };
  footer: {
    visible: boolean;
    tagline: string;
    copyright: string;
    showLanguageToggle: boolean;
    links: { label: string; href: string }[];
    regionLabel: string;
    hiddenButton: {
      label: string;
      message: string;
    };
  };
}

export interface AppViewSchema {
  title: string;
  description: string;
  backButton: string;
  status: string;
  scoring: {
    progressLabel: string;
    setScoreLabel: string;
  };
  placeholders: {
    analytics: string;
    monetization: string;
    tournaments: string;
  };
}

export interface ContactViewSchema {
  title: string;
  subtitle: string;
  form: {
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    captchaLabel: string;
    captchaError: string;
    submitButton: string;
    successTitle: string;
    successMessage: string;
    backButton: string;
  };
}

export interface ContentSchema {
  version: string;
  navigation: {
    logo: string;
    logoBadge: string;
    links: { label: string; href: string }[];
    cta: string;
  };
  landing: LandingPageSchema;
  app: AppViewSchema;
  contact: ContactViewSchema;
}

export const CONTENT: Record<Locale, ContentSchema> = {
  en: {
    version: "1.2.4",
    navigation: {
      logo: "PadelScore Pro",
      logoBadge: "P",
      links: [
        { label: "Features", href: "#features" },
        { label: "Process", href: "#how-it-works" },
        { label: "Install", href: "#install" },
        { label: "Contact", href: "#contact" }
      ],
      cta: "Open App"
    },
    app: {
      title: "Scoring Engine",
      description: "The professional padel scoreboard is initializing. No account required.",
      backButton: "Back to Home",
      status: "System Ready",
      scoring: {
        progressLabel: "Match Progress",
        setScoreLabel: "Sets"
      },
      placeholders: {
        analytics: "Analytics Module Coming Soon",
        monetization: "Pro Features Available in V2",
        tournaments: "Tournament Mode Locked"
      }
    },
    contact: {
      title: "Contact & Feedback",
      subtitle: "Help us build the future of Padel. Share your thoughts, suggestions, or complaints.",
      form: {
        nameLabel: "Your Name",
        emailLabel: "Email Address",
        messageLabel: "Message",
        messagePlaceholder: "Suggestions, complaints, or feedback...",
        captchaLabel: "Security Check: What is",
        captchaError: "Incorrect security answer. Please try again.",
        submitButton: "Send Inquiry",
        successTitle: "Success!",
        successMessage: "Thank you, your message has been received.",
        backButton: "Return Home"
      }
    },
    landing: {
      hero: {
        visible: true,
        badge: "P",
        title: "PadelScore Pro",
        subtitle: "Smart Padel Scoring. Anywhere You Play.",
        primaryCTA: "Start Scoring",
        secondaryCTA: "Install as App",
        image: "https://images.pexels.com/photos/1103829/pexels-photo-1103829.jpeg",
        marqueeText: "PADEL SCORE PRO • THE ULTIMATE SCORING ENGINE • NO REGISTRATION REQUIRED • PWA READY •"
      },
      features: {
        visible: true,
        sectionLabel: "Capabilities",
        sectionTitle: "Designed for performance.",
        items: [
          { icon: "📱", title: "Fully Responsive", description: "Optimized for mobile and tablet landscape. Perfect for bench or sideline viewing." },
          { icon: "🎾", title: "Simple Match Scoring", description: "Keep track of sets and games with a single tap. Designed for the heat of the match." },
          { icon: "⚡", title: "Fast & Lightweight", description: "Loads instantly on any connection. No heavy downloads, just pure scoring speed." },
          { icon: "🔓", title: "No Account Required", description: "Jump straight into scoring. No sign-ups, no profiles, and zero friction." },
          { icon: "📲", title: "Installable as PWA", description: "Add to home screen for a full native app experience with offline support." }
        ],
        bonusTitle: "Wait, there's more...",
        bonusDescription: "New features added every month by the community."
      },
      howItWorks: {
        visible: true,
        sectionLabel: "The Flow",
        sectionTitle: "Simple. Fast. Seamless.",
        items: [
          { stepNumber: 1, title: "Open PadelScore Pro", description: "Launch the app instantly on any device via your browser or home screen shortcut." },
          { stepNumber: 2, title: "Start a Match", description: "Quick setup for singles or doubles. Enter player names and choose your match format." },
          { stepNumber: 3, title: "Tap to Score", description: "Big, high-contrast buttons make it easy to record points even with sweaty hands." },
          { stepNumber: 4, title: "Focus on the Game", description: "The app handles all the scoring rules and history. Just focus on your next winner." }
        ],
        footerTagline: "Instant setup. No friction.",
        footerStats: ["0 Registration", "100% Free", "PWA Ready"]
      },
      audience: {
        visible: true,
        sectionLabel: "Ecosystem",
        sectionTitle: "Who It's For.",
        statLabel: "+24k",
        items: [
          { title: "Casual Players", description: "Focus on the fun. Track your friendly matches without the hassle of manual scores.", icon: "🎾" },
          { title: "Competitive Players", description: "Every point counts. Analyze your performance and track your growth across sessions.", icon: "🏆" },
          { title: "Clubs & Courts", description: "Digitalize your venue. Provide professional scoring tools to your members on every court.", icon: "🏟️" },
          { title: "Coaches & Organizers", description: "Manage tournaments and training sessions with real-time updates and simplified tracking.", icon: "📋" }
        ]
      },
      installGuide: {
        visible: true,
        sectionLabel: "Setup Guide",
        sectionTitle: "Get the native experience.",
        ctaText: "Open App Now",
        ios: {
          label: "Safari for iOS",
          steps: ["Open PadelScore Pro in Safari", "Tap Share", "Tap Add to Home Screen", "Launch from Home Screen"],
          note: "For best experience, open the app before your match starts."
        },
        android: {
          label: "Chrome for Android",
          steps: ["Open PadelScore Pro", "Tap Menu", "Tap Install App", "Open like a native app"],
          note: "Offline support works automatically after the first load."
        },
        pwaBadge: "PWA Ready"
      },
      cta: {
        visible: true,
        title: "Ready to Score Smarter?",
        description: "Use PadelScore Pro on mobile or tablet and keep your focus on the match.",
        buttonText: "Open App"
      },
      footer: {
        visible: true,
        tagline: "Simple. Responsive. Match-Ready.",
        copyright: "© 2024 PadelScore Pro. All rights reserved.",
        showLanguageToggle: true,
        links: [
          { label: "Features", href: "#features" },
          { label: "Process", href: "#how-it-works" },
          { label: "Install", href: "#install" },
          { label: "Contact", href: "#contact" }
        ],
        regionLabel: "Region",
        hiddenButton: {
          label: "Admin",
          message: "Developer Access Requested"
        }
      }
    }
  },
  id: {
    version: "1.2.4",
    navigation: {
      logo: "PadelScore Pro",
      logoBadge: "P",
      links: [
        { label: "Fitur", href: "#features" },
        { label: "Proses", href: "#how-it-works" },
        { label: "Pasang", href: "#install" },
        { label: "Kontak", href: "#contact" }
      ],
      cta: "Buka Aplikasi"
    },
    app: {
      title: "Mesin Skor",
      description: "Papan skor padel profesional sedang diinisialisasi. Tanpa akun.",
      backButton: "Kembali ke Beranda",
      status: "Sistem Siap",
      scoring: {
        progressLabel: "Progres Pertandingan",
        setScoreLabel: "Set"
      },
      placeholders: {
        analytics: "Modul Analisis Segera Hadir",
        monetization: "Fitur Pro Tersedia di V2",
        tournaments: "Mode Turnamen Terkunci"
      }
    },
    contact: {
      title: "Kontak & Masukan",
      subtitle: "Bantu kami membangun masa depan Padel. Bagikan pemikiran, saran, atau keluhan Anda.",
      form: {
        nameLabel: "Nama Anda",
        emailLabel: "Alamat Email",
        messageLabel: "Pesan",
        messagePlaceholder: "Saran, keluhan, atau masukan...",
        captchaLabel: "Cek Keamanan: Berapa",
        captchaError: "Jawaban keamanan salah. Silakan coba lagi.",
        submitButton: "Kirim Pertanyaan",
        successTitle: "Berhasil!",
        successMessage: "Terima kasih, pesan Anda telah diterima.",
        backButton: "Kembali ke Beranda"
      }
    },
    landing: {
      hero: {
        visible: true,
        badge: "P",
        title: "PadelScore Pro",
        subtitle: "Skor Padel Pintar. Di Mana Pun Anda Bermain.",
        primaryCTA: "Mulai Skor",
        secondaryCTA: "Pasang Aplikasi",
        image: "https://images.unsplash.com/photo-1626224580194-860c1d68600d?auto=format&fit=crop&q=80&w=1200",
        marqueeText: "PADEL SCORE PRO • MESIN SKOR TERBAIK • TANPA REGISTRASI • SIAP PWA •"
      },
      features: {
        visible: true,
        sectionLabel: "Kemampuan",
        sectionTitle: "Didesain untuk performa.",
        items: [
          { icon: "📱", title: "Responsif Penuh", description: "Dioptimalkan untuk ponsel dan tablet. Sempurna untuk dilihat dari pinggir lapangan." },
          { icon: "🎾", title: "Catat Skor Simpel", description: "Lacak set dan game dengan satu ketukan. Didesain untuk momen pertandingan." },
          { icon: "⚡", title: "Cepat & Ringan", description: "Memuat seketika di koneksi apa pun. Tanpa unduhan berat, hanya kecepatan skor murni." },
          { icon: "🔓", title: "Tanpa Akun", description: "Langsung mulai mencatat skor. Tanpa pendaftaran, tanpa profil, tanpa ribet." },
          { icon: "📲", title: "Pasang sebagai PWA", description: "Tambahkan ke layar utama untuk pengalaman aplikasi asli dengan dukungan offline." }
        ],
        bonusTitle: "Tunggu, ada lagi...",
        bonusDescription: "Fitur baru ditambahkan setiap bulan oleh komunitas."
      },
      howItWorks: {
        visible: true,
        sectionLabel: "Alur Kerja",
        sectionTitle: "Simpel. Cepat. Mulus.",
        items: [
          { stepNumber: 1, title: "Buka PadelScore Pro", description: "Luncurkan aplikasi secara instan di perangkat apa pun melalui browser." },
          { stepNumber: 2, title: "Mulai Pertandingan", description: "Pengaturan cepat untuk tunggal atau ganda. Masukkan nama pemain." },
          { stepNumber: 3, title: "Ketuk Skor", description: "Tombol besar kontras tinggi memudahkan pencatatan poin meski berkeringat." },
          { stepNumber: 4, title: "Fokus Bermain", description: "Aplikasi menangani semua aturan skor dan riwayat. Fokuslah pada kemenangan." }
        ],
        footerTagline: "Setup instan. Tanpa hambatan.",
        footerStats: ["0 Registrasi", "100% Gratis", "Siap PWA"]
      },
      audience: {
        visible: true,
        sectionLabel: "Ekosistem",
        sectionTitle: "Untuk Siapa.",
        statLabel: "+24rb",
        items: [
          { title: "Pemain Kasual", description: "Fokus pada kesenangan. Lacak pertandingan tanpa kerumitan skor manual.", icon: "🎾" },
          { title: "Pemain Kompetitif", description: "Setiap poin berarti. Analisis kinerja Anda dan lacak pertumbuhan.", icon: "🏆" },
          { title: "Klub & Lapangan", description: "Digitalisasi venue Anda. Berikan alat skor profesional kepada anggota.", icon: "🏟️" },
          { title: "Pelatih & Penyelenggara", description: "Turnamen dan sesi pelatihan dengan pembaruan waktu nyata.", icon: "📋" }
        ]
      },
      installGuide: {
        visible: true,
        sectionLabel: "Panduan Setup",
        sectionTitle: "Dapatkan pengalaman asli.",
        ctaText: "Buka Sekarang",
        ios: {
          label: "Safari untuk iOS",
          steps: ["Buka di Safari", "Bagikan", "Tambah ke Layar Utama", "Buka dari Layar Utama"],
          note: "Buka sebelum pertandingan dimulai."
        },
        android: {
          label: "Chrome untuk Android",
          steps: ["Buka Aplikasi", "Ketuk Menu", "Instal Aplikasi", "Buka seperti aplikasi asli"],
          note: "Dukungan offline aktif otomatis."
        },
        pwaBadge: "Siap PWA"
      },
      cta: {
        visible: true,
        title: "Siap Mencatat Skor?",
        description: "Gunakan PadelScore Pro di ponsel atau tablet dan tetap fokus pada pertandingan.",
        buttonText: "Buka Aplikasi"
      },
      footer: {
        visible: true,
        tagline: "Simpel. Responsif. Siap Tanding.",
        copyright: "© 2024 PadelScore Pro. Hak cipta dilindungi.",
        showLanguageToggle: true,
        links: [
          { label: "Fitur", href: "#features" },
          { label: "Proses", href: "#how-it-works" },
          { label: "Pasang", href: "#install" },
          { label: "Kontak", href: "#contact" }
        ],
        regionLabel: "Wilayah",
        hiddenButton: {
          label: "Admin",
          message: "Akses Pengembang Diminta"
        }
      }
    }
  }
};
