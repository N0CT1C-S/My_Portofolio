import Lenis from "lenis";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cloud,
  Code2,
  Mail,
  Menu,
  Moon,
  Network,
  Shield,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const SITE = {
  brandName: "MUHAMMAD SABILILLAH",
  fullName: "Muhammad Sabilillah Ramadhan",
  nickname: "Sabil",
  email: "mr3643801@gmail.com",
  heroHeadingLines: ["MEMBANGUN", "INFRASTRUKTUR CLOUD."],
  roleSubtitle: "Cloud Engineering | Keamanan Siber | Jaringan",
  heroDescription:
    "Muhammad Sabilillah Ramadhan — membangun infrastruktur Linux yang tangguh, sistem web self-hosted, dan praktik laboratorium keamanan siber dari Cirebon, Indonesia. Dirancang dengan disiplin, kontras, dan presisi.",
  copyrightName: "Muhammad Sabilillah Ramadhan",
  footerTagline: "INFRASTRUKTUR, JARINGAN & KEAMANAN SIBER.",
};

const NAV_LINKS = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Sertifikat", href: "#certs" },
  { label: "Keahlian", href: "#skills" },
  { label: "Proyek", href: "#projects" },
  { label: "Kontak", href: "#contact" },
];

const ABOUT = {
  eyebrow: "DOSSIER // 01",
  heading: "PROFIL & LATAR BELAKANG",
  intro:
    "Saya memandang cloud, jaringan, dan keamanan siber layaknya seorang arsitek sistem yang bekerja secara presisi—menghilangkan kompleksitas berlebih hingga hanya tersisa struktur, ketahanan, dan kejelasan.",
  journey:
    "Saya Muhammad Sabilillah Ramadhan, siswa kelas XI SMK As-Salafiyah Plumbon jurusan Teknik Komputer dan Jaringan (TKJ) di Cirebon, Indonesia. Saya berpengalaman mengelola server VPS Linux, mengonfigurasi reverse proxy Nginx dengan SSL/TLS, serta melakukan latihan laboratorium keamanan web di PortSwigger, TryHackMe, dan Hack The Box.",
  focus:
    "Fokus saya adalah mengintegrasikan infrastruktur dengan pengembangan perangkat lunak, meliputi bot otomatisasi Python, REST API berbasis Flask/Gunicorn, aplikasi Android Kotlin native, serta antarmuka React dan Tailwind CSS yang terstruktur.",
  philosophy:
    "Kejernihan di tengah gelap. Sistem yang kuat tidak perlu berisik untuk dipercaya—ia bertahan lewat arsitektur, keamanan, dan ketelitian.",
};

const CERTIFICATIONS = [
  {
    id: "aws-tech-essentials",
    image: "/images/AWS_Technical Esentials.jpg",
    thumb: "/images/AWS.png",
    code: "CERT // 01",
    title: "AWS Technical Essentials (Instruktur Indonesia)",
    issuer: "AWS Training & Certification",
    shortPenerbit: "AWS",
    status: "NEW · DEC 2026",
    type: "Course Completion",
    credentialId: "AWS-TE-2026",
    crest: "cloud",
    featured: true,
    description:
      "Pemahaman dasar praktis tentang layanan inti AWS meliputi komputasi, penyimpanan, database, jaringan, dan keamanan dengan bimbingan instruktur resmi AWS.",
    skills: [
      "Amazon EC2",
      "Amazon S3",
      "AWS IAM",
      "VPC",
      "RDS",
      "Cloud Security",
    ],
  },
  {
    id: "aws-cp-essentials",
    image: "/images/Sertif_AWS_Cloud_Practitionerr.png",
    thumb: "/images/AWS.png",
    code: "CERT // 02",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    shortPenerbit: "AWS",
    status: "AUG 2026",
    type: "Completion & Badge",
    credentialId: "AWS-CPE-2026",
    crest: "cloud",
    featured: false,
    description:
      "Konsep inti komputasi awan, infrastruktur global AWS, model tanggung jawab bersama, skema harga, penagihan, dan dasar tata kelola cloud.",
    skills: [
      "Cloud Concepts",
      "Global Infrastructure",
      "Shared Responsibility",
      "Billing & Pricing",
    ],
  },
  {
    id: "ibm-cyber-fundamentals",
    image: "/images/IBM_Cybersecurty_Fundamentals.png",
    thumb: "/images/IBM.png",
    code: "CERT // 03",
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    shortPenerbit: "IBM",
    status: "MAY 2026",
    type: "Verified Digital Badge",
    credentialId: "CREDLY-IBM-2026",
    crest: "shield",
    featured: false,
    description:
      "Dasar operasional keamanan siber, lanskap ancaman, konsep kriptografi, strategi pertahanan berlapis, dan dasar penanganan insiden.",
    skills: [
      "Threat Analysis",
      "CIA Triad",
      "Cryptography",
      "Incident Response",
    ],
  },
  {
    id: "cisco-intro-cyber",
    image: "/images/Introduction_to_Cybersecurity_certificate.png",
    thumb: "/images/cisco.png",
    code: "CERT // 04",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    shortPenerbit: "CISCO",
    status: "MAY 2026",
    type: "Certificate & Badge",
    credentialId: "46ae0748-0695-4e7a-96b1-76a4307fdd38",
    crest: "shield",
    featured: false,
    description:
      "Konsep dasar pertahanan siber mencakup jenis serangan, kerentanan, perlindungan data pribadi maupun organisasi, serta pertahanan jaringan.",
    skills: [
      "Cyber Defense",
      "Vulnerabilities",
      "Data Protection",
      "Threat Vectors",
    ],
  },
  {
    id: "cisco-networking-basics",
    image: "/images/Networking_Basics_certificate.png",
    thumb: "/images/cisco.png",
    code: "CERT // 05",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    shortPenerbit: "CISCO",
    status: "MAY 2026",
    type: "Certificate & Badge",
    credentialId: "f5a804e3-1b6a-4f66-9142-317ede698627",
    crest: "network",
    featured: false,
    description:
      "Prinsip penting jaringan komputer termasuk model OSI dan TCP/IP, pengalamatan IPv4/IPv6, routing, switching, dan diagnosa praktis.",
    skills: [
      "OSI & TCP/IP",
      "IPv4 / IPv6",
      "Routing & Switching",
      "Diagnostics",
    ],
  },
  {
    id: "cisco-python-1",
    image: "/images/Python_Essentials_1_certificate_.png",
    thumb: "/images/cisco.png",
    code: "CERT // 06",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    shortPenerbit: "CISCO",
    status: "JUN 2026",
    type: "Certificate & Badge",
    credentialId: "d580072d-c36d-40c3-8cf0-ba7867ee3af6",
    crest: "code",
    featured: false,
    description:
      "Dasar pemrograman Python: tipe data, alur kontrol, perulangan, fungsi, struktur koleksi data, dan penanganan error (exception).",
    skills: [
      "Python Syntax",
      "Control Flow",
      "Data Structures",
      "Functions",
      "Exceptions",
    ],
  },
];

const SKILLS = [
  {
    index: "01",
    name: "Cloud & VPS",
    discipline: "Infrastruktur",
    icon: "cloud",
    items: ["AWS", "Ubuntu VPS", "Nginx", "Certbot SSL"],
    note: "Menjalankan layanan self-hosted di balik reverse proxy Nginx dengan TLS otomatis.",
  },
  {
    index: "02",
    name: "Keamanan Siber",
    discipline: "Pertahanan & Lab",
    icon: "shield",
    items: ["PortSwigger", "TryHackMe", "HTB", "UFW"],
    note: "Praktik lab SQLi, penguatan firewall, dan dasar-dasar pertahanan sistem.",
  },
  {
    index: "03",
    name: "Jaringan",
    discipline: "Konektivitas",
    icon: "network",
    items: ["Cisco Packet Tracer", "TCP/IP", "SSH", "DNS"],
    note: "Pengalamatan IP, subnetting, dasar routing, dan akses remote VPS.",
  },
  {
    index: "04",
    name: "Linux & Dev",
    discipline: "Lingkungan Kerja",
    icon: "terminal",
    items: ["EndeavourOS", "Python", "React + Vite", "Kotlin"],
    note: "Menggunakan Linux berbasis Arch sehari-hari untuk membangun otomatisasi, API, dan aplikasi.",
  },
];

const PROJECTS = [
  {
    id: "sigma-music",
    image: "/images/SIGMA_MUSIC.jpeg",
    code: "MISSION // 01",
    year: "2026",
    category: "Mobile & Backend",
    title: "Σ-Music (Android Streaming)",
    description:
      "Aplikasi streaming musik Android berbasis Kotlin dengan backend API Python Flask/Gunicorn di Ubuntu VPS di balik Nginx dan Certbot SSL.",
    tech: ["Kotlin", "Android", "Python Flask", "Ubuntu VPS", "Nginx"],
    liveUrl:
      "https://www.mediafire.com/file/cm92a9a0mk30wz8/Sigma-Music-v1.1-debug.apk/file",
    githubUrl: "https://github.com/N0CT1C-S/bot.git",
    motif: "eclipse",
    featured: true,
  },
  {
    id: "nextcloud-cloud",
    image: "/images/nextcloud_icon_130873.webp",
    code: "MISSION // 02",
    year: "2026",
    category: "Cloud Self-Hosted",
    title: "Nextcloud Personal Cloud",
    description:
      "Server penyimpanan cloud pribadi dan sinkronisasi file di Ubuntu Server untuk backup, manajemen dokumen, dan akses jarak jauh yang aman.",
    tech: ["Nextcloud", "Ubuntu Server", "Nginx", "SSL/TLS"],
    githubUrl: "https://github.com/N0CT1C-S/Private-Cloud.git",
    motif: "eclipse",
    featured: false,
  },
  {
    id: "Jellyfin",
    image: "/images/jeffyln.png",
    code: "MISSION // 04",
    year: "2026",
    category: "Server Media Open-Source",
    title: "Jellyfin Media Server",
    description:
      "Server media alternatif open-source di Ubuntu Server untuk streaming lokal bebas iklan, pengelolaan metadata, dan pemutaran lintas perangkat.",
    tech: ["Jellyfin", "Ubuntu Server", "Self-Hosted", "Linux"],
    githubUrl: "https://github.com/N0CT1C-S/Proejct_J.git",
    motif: "crescent",
    featured: false,
  },
  {
    id: "whatsapp-bot",
    image: "/images/LOGO_PROEJCT_BOT_WA.png",
    code: "MISSION // 05",
    year: "2026",
    category: "Bot Otomatisasi",
    title: "SIGMA WhatsApp Bot",
    description:
      "Bot WhatsApp Python berbasis neonize dan Gemini API dengan fitur tanya jawab !tanya serta pembuat stiker WebP 512×512.",
    tech: ["Python", "neonize", "Gemini API", "WebP"],
    liveUrl:
      "https://api.whatsapp.com/send/?phone=6281234567890&text&type=phone_number&app_absent=0",
    githubUrl: "https://github.com/N0CT1C-S/bot.git",
    motif: "labyrinth",
    featured: false,
  },
  {
    id: "auto-clicker",
    image: "/images/autoliccker.png",
    code: "MISSION // 06",
    year: "2026",
    category: "Alat Otomatisasi",
    title: "Auto Clicker",
    description:
      "Utilitas otomatisasi ringan untuk melakukan klik mouse berulang secara otomatis dengan pengaturan interval dan tombol pintas (hotkey).",
    tech: ["Python", "Automation", "Desktop Tool", "Linux"],
    githubUrl: "https://github.com/N0CT1C-S/autocklicker.git",
    motif: "obelisk",
    featured: false,
  },
  {
    id: "port-scanner",
    image: "/images/Nmap.png",
    code: "MISSION // 07",
    year: "2026",
    category: "Utilitas Keamanan",
    title: "TCP Port Scanner",
    description:
      "Alat pemindai port TCP berbasis Python yang ringan di Linux untuk diagnosa jaringan dan enumerasi port.",
    tech: ["Python", "TCP/IP", "Linux", "Cybersecurity"],
    githubUrl: "https://github.com/N0CT1C-S/port_scam.py.git",
    motif: "obelisk",
    featured: false,
  },
  {
    id: "qr-generator",
    image: "/images/proejct_QR.png",
    code: "MISSION // 08",
    year: "2026",
    category: "Aplikasi Utilitas",
    title: "QR Code Generator",
    description:
      "Alat sederhana untuk mengubah teks, tautan URL, atau kontak menjadi kode QR yang rapi dan siap diunduh.",
    tech: ["QR Code", "Utility", "Web / JS"],
    githubUrl: "https://github.com/N0CT1C-S/QR.git",
    motif: "crescent",
    featured: false,
  },
  {
    id: "calculator-app",
    image: "/images/KALKULATOR.png",
    code: "MISSION // 09",
    year: "2026",
    category: "Aplikasi Web / Utilitas",
    title: "Kalkulator",
    description:
      "Aplikasi kalkulator responsif dan bersih untuk perhitungan aritmatika harian dengan antarmuka minimalis.",
    tech: ["JavaScript", "HTML/CSS", "UI"],
    liveUrl: "https://n0ct1c-s.github.io/Kalkulator-mobile/",
    githubUrl: "https://github.com/N0CT1C-S/Kalkulator-mobile.git",
    motif: "eclipse",
    featured: false,
  },
  {
    id: "dokumentasi",
    image: "/images/nextcloud_icon_130873.webp",
    code: "MISSION // 11",
    year: "2026",
    category: "Dokumentasi & Catatan",
    title: "Dokumentasi Code",
    description: "Kumpulan dokumentasi tentang berbagai bahasa pemrogramaan.",
    tech: ["Markdown", "Linux", "Nginx", "Self-Hosted"],
    githubUrl: "https://github.com/N0CT1C-S/Project-Dokumentasi-1.git",
    motif: "eclipse",
    featured: false,
  },

  {
    id: "sqli-writeups",
    image: "/images/http-https.png",
    code: "MISSION // 10",
    year: "2026",
    category: "Riset Keamanan & Web",
    title: "PortSwigger SQLi Writeups",
    description:
      "Dokumentasi Markdown terstruktur yang membahas bypass filter SQL Injection lewat XML encoding dan enumerasi database MySQL maupun MSSQL.",
    tech: ["Web Security", "CLI", "Terminal", "SHELL"],
    githubUrl: "https://github.com/N0CT1C-S/http-to-https-Nextcloud.git",
    motif: "crescent",
    featured: true,
  },
];
// communing soon
const SOCIALS = [
  {
    label: "Email",
    handle: "mr3643801@gmail.com",
    href: "mailto:mr3643801@gmail.com",
    type: "email",
  },
  {
    label: "GitHub",
    handle: "github.com/N0CT1C-S",
    href: "https://github.com/N0CT1C-S",
    type: "github",
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/muhammad-sabilillah-ramadhan-1a1542407",
    href: "https://www.linkedin.com/in/muhammad-sabilillah-ramadhan-1a1542407/",
    type: "linkedin",
  },
  {
    label: "Instagram",
    handle: "@sab1l_11",
    href: "https://www.instagram.com/sab1l_11/",
    type: "instagram",
  },
];

function playPersonaSound() {
  try {
    const sfx = new Audio("/audio/switch.mp3");
    sfx.volume = 0.7;
    sfx.play().catch(() => {});
  } catch {}
}

const HERO_TYPING_PHRASES = [
  "INFRASTRUKTUR CLOUD.",
  "SISTEM & JARINGAN.",
  "KEAMANAN DIGITAL.",
  "SOLUSI OTOMATISASI.",
];

function TypewriterText({ phrases, start = true }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start || !phrases.length) return;
    const current = phrases[phraseIdx % phrases.length];
    const atEnd = !deleting && text === current;
    const atStart = deleting && text === "";

    let delay = deleting ? 38 : 72;
    if (atEnd) delay = 2200;
    if (atStart) delay = 280;

    const timer = setTimeout(() => {
      if (atEnd) {
        setDeleting(true);
      } else if (atStart) {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIdx, phrases, start]);

  return (
    <>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="mk-cursor ml-1 inline-block h-[0.78em] w-[3px] align-[-0.06em]"
        style={{ backgroundColor: "var(--accent-gold)" }}
      />
    </>
  );
}

const PROJECT_DETAILS = {
  "sigma-music": {
    architecture:
      "Android (Kotlin) → HTTPS Nginx Reverse Proxy → Gunicorn + Flask API → Ubuntu 22.04 VPS",
    highlights: [
      "Streaming audio dari backend self-hosted dengan caching genre di memori.",
      "Diamankan SSL/TLS otomatis menggunakan Certbot dan firewall UFW.",
      "UI mobile minimalis dengan transisi halus mengikuti gestur.",
    ],
    snippet:
      "proxy_pass http://127.0.0.1:8000;\nproxy_set_header Host $host;\nproxy_set_header X-Forwarded-Proto $scheme;",
  },
  "port-scanner": {
    architecture:
      "CLI Python (socket) → TCP Connect Scan → Filter Port Terbuka",
    highlights: [
      "Enumerasi rentang port TCP ringan untuk diagnosa cepat di Linux.",
      "Menggunakan timeout adaptif agar proses scan tidak menggantung.",
      "Cocok untuk verifikasi awal sebelum pengujian lebih lanjut dengan Nmap.",
    ],
    snippet:
      "with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:\n    s.settimeout(0.5)\n    result = s.connect_ex((target, port))",
  },
  "sqli-writeups": {
    architecture:
      "PortSwigger Lab → Burp Suite Repeater → XML Encoding Bypass → Dokumentasi Markdown",
    highlights: [
      "Bypass WAF/filter karakter SQL dengan XML hex/entity encoding.",
      "Enumerasi versi database MySQL dan MSSQL secara terstruktur.",
      "Langkah reproduksi lengkap per lab agar mudah dipelajari ulang.",
    ],
    snippet:
      "<stockCheck>\n  <productId>1</productId>\n  <storeId>1 &#x55;&#x4e;&#x49;&#x4f;&#x4e; SELECT NULL</storeId>\n</stockCheck>",
  },
};

function ProjectModal({ project, isLight, onClose, onPlaceholderClick }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const extra = PROJECT_DETAILS[project.id] || {
    architecture: `${project.category} · ${project.tech.join(" → ")}`,
    highlights: [
      project.description,
      "Dibangun dengan fokus pada performa, kesederhanaan, dan kemudahan pemeliharaan.",
    ],
    snippet: "",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[125] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 transition-opacity"
        style={{
          backgroundColor: isLight
            ? "rgba(20, 22, 26, 0.55)"
            : "rgba(4, 5, 8, 0.84)",
          backdropFilter: "blur(6px)",
        }}
      />

      <div
        className="mk-modal-enter relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border p-5 shadow-2xl sm:p-8"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--accent-gold)",
          color: "var(--text-primary)",
        }}
      >
        <CornerBrackets accent />

        <div
          className="flex items-start justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--accent-gold)" }}
            >
              {project.code} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-medium tracking-wide sm:text-3xl"
            >
              {project.title}
            </h3>
            <p
              className="mt-1 text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--text-muted)" }}
            >
              {project.category}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="flex h-10 w-10 shrink-0 items-center justify-center border transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            style={{
              borderColor: "var(--border-moon)",
              color: "var(--text-primary)",
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.image && (
          <div
            className="mt-6 overflow-hidden border"
            style={{ borderColor: "var(--border-moon)" }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="max-h-72 w-full object-cover object-center"
            />
          </div>
        )}

        <p
          className="mt-6 text-sm leading-7"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        <div
          className="mt-6 border p-4"
          style={{
            backgroundColor: "var(--bg-primary)",
            borderColor: "var(--border-moon)",
          }}
        >
          <p
            className="text-[10px] uppercase tracking-editorial"
            style={{ color: "var(--accent-gold)" }}
          >
            Arsitektur & Alur
          </p>
          <p className="mt-2 font-mono text-xs leading-6 sm:text-[13px]">
            {extra.architecture}
          </p>
        </div>

        <ul
          className="mt-5 space-y-2 text-sm leading-6"
          style={{ color: "var(--text-muted)" }}
        >
          {extra.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45"
                style={{ backgroundColor: "var(--accent-gold)" }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {extra.snippet && (
          <pre
            className="mt-5 overflow-x-auto border p-4 font-mono text-xs leading-6"
            style={{
              backgroundColor: "var(--bg-primary)",
              borderColor: "var(--border-moon)",
              color: "var(--text-primary)",
            }}
          >
            <code>{extra.snippet}</code>
          </pre>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="border px-3 py-1 text-[10px] uppercase tracking-[0.16em]"
              style={{ borderColor: "var(--border-moon)" }}
            >
              {t}
            </li>
          ))}
        </ul>

        <div
          className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t pt-5"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="border px-5 py-3 text-[11px] uppercase tracking-editorial transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            style={{
              borderColor: "var(--border-moon)",
              color: "var(--text-primary)",
            }}
          >
            Tutup
          </button>
          <a
            href={project.githubUrl}
            target={
              project.githubUrl?.startsWith("http") ? "_blank" : undefined
            }
            rel={
              project.githubUrl?.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            onClick={(e) => {
              if (!project.githubUrl?.startsWith("http")) {
                onPlaceholderClick(e, `${project.title} Kode Sumber`);
              }
            }}
            className="inline-flex items-center gap-2 border px-5 py-3 text-[11px] font-medium uppercase tracking-editorial transition-colors"
            style={{
              backgroundColor: "var(--accent-gold)",
              borderColor: "var(--accent-gold)",
              color: isLight ? "#FFFFFF" : "#08090D",
            }}
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>Kode Sumber</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function CommandTerminal({
  open,
  onClose,
  persona,
  onSetPersona,
  onCopyEmail,
  onTriggerMatrix,
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "sys",
      text: "Terminal Portofolio Muhammad Sabilillah Ramadhan v1.0 — ketik 'help' untuk melihat daftar perintah.",
    },
  ]);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(
      () => inputRef.current && inputRef.current.focus(),
      60,
    );
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!open) return null;

  const push = (entries) => setHistory((prev) => [...prev, ...entries]);

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    const out = [{ type: "cmd", text: cmd }];

    if (lower === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    if (lower === "exit" || lower === "quit") {
      setInput("");
      onClose();
      return;
    }
    if (lower === "help") {
      out.push({
        type: "res",
        text: [
          "whoami              - info singkat pemilik",
          "ls projects         - daftar proyek selesai",
          "certs               - daftar sertifikat & kredensial",
          "skills              - daftar keahlian inti",
          "theme <mode>        - moon | mr | fufufafa",
          "cd <section>        - home | about | certs | skills | projects | contact",
          "email               - salin email ke clipboard",
          "nmap                - scan simulasi port target",
          "cat secret.txt      - baca catatan tersembunyi",
          "matrix              - aktifkan efek matrix rain",
          "clear / exit        - bersihkan atau tutup terminal",
        ].join("\n"),
      });
    } else if (lower === "whoami") {
      out.push({
        type: "res",
        text: `${SITE.fullName} — Siswa TKJ SMK As-Salafiyah Plumbon, fokus pada Cloud Engineering, Jaringan, dan Keamanan Siber (Cirebon, Indonesia).`,
      });
    } else if (lower === "ls projects" || lower === "projects") {
      out.push({
        type: "res",
        text: PROJECTS.map((pr) => `• ${pr.title} [${pr.category}]`).join("\n"),
      });
    } else if (lower === "certs" || lower === "ls certs") {
      out.push({
        type: "res",
        text: CERTIFICATIONS.map(
          (c) => `• ${c.title} (${c.shortPenerbit} · ${c.status})`,
        ).join("\n"),
      });
    } else if (lower === "skills") {
      out.push({
        type: "res",
        text: SKILLS.map((s) => `• ${s.name}: ${s.items.join(", ")}`).join(
          "\n",
        ),
      });
    } else if (lower.startsWith("theme ")) {
      const target = lower.replace("theme ", "").trim();
      if (["moon", "mr", "fufufafa"].includes(target)) {
        onSetPersona(target);
        out.push({
          type: "res",
          text: `Tema diubah ke persona: ${target.toUpperCase()}`,
        });
      } else {
        out.push({
          type: "err",
          text: "Mode tidak valid. Pilihan: moon, mr, fufufafa.",
        });
      }
    } else if (lower.startsWith("cd ")) {
      const sec = lower.replace("cd ", "").replace("#", "").trim();
      const el = document.getElementById(sec);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        onClose();
        setInput("");
        return;
      }
      out.push({ type: "err", text: `Section '${sec}' tidak ditemukan.` });
    } else if (lower === "nmap" || lower.startsWith("nmap ")) {
      out.push({
        type: "res",
        text: [
          "Starting Nmap 7.95 at portofoliosigma.duckdns.org",
          "PORT     STATE  SERVICE",
          "22/tcp   open   ssh (custom port)",
          "80/tcp   open   http (redirect -> https)",
          "443/tcp  open   https (nginx + certbot tls)",
          "Nmap done: 1 IP address scanned in 0.42s",
        ].join("\n"),
      });
    } else if (lower === "cat secret.txt") {
      out.push({
        type: "sys",
        text: 'ACCESS GRANTED: "Kejernihan di tengah gelap. Sistem yang kuat tidak perlu berisik untuk dipercaya." — SABIL',
      });
    } else if (lower === "matrix") {
      onClose();
      if (onTriggerMatrix) onTriggerMatrix();
      setInput("");
      return;
    } else if (lower === "email") {
      onCopyEmail();
      out.push({ type: "res", text: `Email disalin: ${SITE.email}` });
    } else {
      out.push({
        type: "err",
        text: `Perintah tidak dikenali: '${cmd}'. Ketik 'help'.`,
      });
    }

    push(out);
    setInput("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette Terminal"
      className="fixed inset-0 z-[170] flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(4, 5, 8, 0.78)",
          backdropFilter: "blur(6px)",
        }}
      />
      <div
        className="mk-modal-enter relative z-10 flex w-full max-w-2xl flex-col overflow-hidden border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-primary)",
          borderColor: "var(--accent-gold)",
          color: "var(--text-primary)",
        }}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-3 text-[10px] uppercase tracking-editorial"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-moon)",
          }}
        >
          <span
            className="flex items-center gap-2"
            style={{ color: "var(--accent-gold)" }}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>sabil@dossier:~ ({persona})</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup terminal"
            className="flex h-7 w-7 items-center justify-center border transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            style={{ borderColor: "var(--border-moon)" }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-72 min-h-[200px] overflow-y-auto px-4 py-4 font-mono text-xs leading-6">
          {history.map((item, idx) => (
            <div key={idx} className="mb-2 whitespace-pre-wrap">
              {item.type === "cmd" ? (
                <span>
                  <span style={{ color: "var(--accent-gold)" }}>
                    sabil@portfolio:~${" "}
                  </span>
                  <span>{item.text}</span>
                </span>
              ) : (
                <span
                  style={{
                    color:
                      item.type === "err"
                        ? "#E05263"
                        : item.type === "sys"
                          ? "var(--accent-gold)"
                          : "var(--text-muted)",
                  }}
                >
                  {item.text}
                </span>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t px-4 py-3 font-mono text-xs"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-moon)",
          }}
        >
          <span style={{ color: "var(--accent-gold)" }}>$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Masukkan perintah (help, whoami, ls projects, theme fufufafa)..."
            className="w-full bg-transparent text-xs outline-none"
            style={{ color: "var(--text-primary)" }}
          />
        </form>
      </div>
    </div>
  );
}

const PROJECT_FILTER_TABS = ["ALL", "CLOUD", "SECURITY", "TOOLS"];
const PROJECT_FILTER_MAP = {
  dokumentasi: "CLOUD",
  "sigma-music": "CLOUD",
  "nextcloud-cloud": "CLOUD",
  "jellyfin-server": "CLOUD",
  "port-scanner": "SECURITY",
  "sqli-writeups": "SECURITY",
  "whatsapp-bot": "TOOLS",
  "auto-clicker": "TOOLS",
  "qr-generator": "TOOLS",
  "calculator-app": "TOOLS",
};

function ScrambleText({ text, className = "", style }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);
  const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*";

  const trigger = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    let frame = 0;
    timerRef.current = setInterval(() => {
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "/") return ch;
          if (idx < frame) return text[idx];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      setDisplay(next);
      frame += 0.35;
      if (frame >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 32);
  };

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      onMouseEnter={trigger}
      className={`cursor-default font-mono ${className}`}
      style={style}
    >
      {display}
    </span>
  );
}

function MatrixRainOverlay({ active, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const onKey = (e) => {
      if (e.key === "Escape" || (e.ctrlKey && e.key.toLowerCase() === "c")) {
        onDone();
      }
    };
    window.addEventListener("keydown", onKey);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => window.removeEventListener("keydown", onKey);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return () => window.removeEventListener("keydown", onKey);
    }

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    ctx.fillStyle = "#08090D";
    ctx.fillRect(0, 0, width, height);

    const fontSize = 16;
    const columns = Math.floor(width / fontSize);
    const drops = Array.from({ length: columns }, () => 0);
    const glyphs = "01アイウエオカキクケコSABIL#$%";

    const interval = setInterval(() => {
      ctx.fillStyle = "rgba(8, 9, 13, 0.1)";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#34D399";
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    }, 45);

    const timeout = setTimeout(() => {
      onDone();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div
      onClick={onDone}
      className="fixed inset-0 z-[180] cursor-pointer"
      aria-label="Matrix effect, klik atau tekan Esc untuk keluar"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 border border-[#34D399]/50 bg-[#08090D]/85 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#34D399]">
        ESC / KLIK UNTUK KELUAR
      </div>
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function CrestIcon({ type, className = "h-5 w-5" }) {
  switch (type) {
    case "cloud":
      return <Cloud className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "network":
      return <Network className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "code":
      return <Code2 className={className} />;
    default:
      return <Award className={className} />;
  }
}

function GithubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function MoonLogo({ isLight, persona, className = "h-6 w-6" }) {
  const isFufufafa = persona === "fufufafa";
  const src = isLight
    ? "/images/mr_knight_atas_home.png"
    : isFufufafa
      ? "/profile/kucing%20(2).jpg"
      : "/images/atas_home.jpg";

  return (
    <img
      src={src}
      alt="Logo"
      className={`${className} rounded-full object-cover border transition-all duration-300`}
      style={{
        borderColor: isLight ? "#9E7C3E" : isFufufafa ? "#E05263" : "#B99A61",
      }}
    />
  );
}

function HorusDivider({ isLight, className = "" }) {
  const accent = isLight ? "#9E7C3E" : "#B99A61";
  const stroke = isLight ? "#14161A" : "#D8DCE8";
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${accent}66)`,
        }}
      />
      <svg width="46" height="16" viewBox="0 0 46 16" fill="none">
        <path
          d="M23 1L29 8L23 15L17 8L23 1Z"
          stroke={accent}
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        <circle cx="23" cy="8" r="1.6" fill={stroke} fillOpacity="0.9" />
        <path
          d="M1 8H13M33 8H45"
          stroke={stroke}
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${accent}66)`,
        }}
      />
    </div>
  );
}

function CornerBrackets({ accent = false }) {
  const color = accent ? "var(--accent-gold)" : "var(--bracket-color)";
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-l border-t"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-r border-t"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-l border-b"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-r border-b"
        style={{ borderColor: color }}
      />
    </>
  );
}

function StarfieldParticles({ isLight, persona }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const count = isMobile ? 22 : 38;
    const linkDist = isMobile ? 110 : 145;
    const mouseDist = isMobile ? 120 : 175;
    const mouse = { x: -9999, y: -9999 };
    const isFufufafa = persona === "fufufafa";

    const nodeColor = isLight ? "20,22,26" : "216,220,232";
    const accentColor = isLight
      ? "158,124,62"
      : isFufufafa
        ? "224,82,99"
        : "185,154,97";

    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.9,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      accent: i % 4 === 0,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isLight ? 0.18 : 0.22);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(${accentColor},${alpha * 1.15})`
                : `rgba(${nodeColor},${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < mouseDist) {
          const mAlpha = (1 - mDist / mouseDist) * (isLight ? 0.42 : 0.52);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${accentColor},${mAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.accent
          ? `rgba(${accentColor},${isLight ? 0.65 : 0.78})`
          : `rgba(${nodeColor},${isLight ? 0.35 : 0.45})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [isLight, persona]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full opacity-90"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    />
  );
}

function MoonLabyrinthArt({ isLight, className = "" }) {
  const stroke = isLight ? "#14161A" : "#D8DCE8";
  const fill = isLight ? "#F6F5F1" : "#08090D";
  const accent = isLight ? "#9E7C3E" : "#B99A61";
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="200"
        cy="200"
        r="176"
        stroke={stroke}
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="88 22"
      />
      <circle
        cx="200"
        cy="200"
        r="144"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="110 18"
      />
      <circle
        cx="200"
        cy="200"
        r="112"
        stroke={stroke}
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M236 106A98 98 0 1 0 236 294A74 74 0 0 1 236 106Z"
        fill={stroke}
        fillOpacity={isLight ? 0.9 : 0.88}
      />
      <path
        d="M200 58L210 74L200 90L190 74Z"
        stroke={accent}
        strokeWidth="1.2"
        fill={fill}
      />
      <circle
        cx="200"
        cy="200"
        r="16"
        stroke={accent}
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

function KhonsuMonolithArt({ isLight, className = "" }) {
  const bg = isLight ? "#EFECE5" : "#0D0F15";
  const primary = isLight ? "#14161A" : "#D8DCE8";
  const accent = isLight ? "#9E7C3E" : "#B99A61";
  return (
    <svg
      viewBox="0 0 420 520"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="420" height="520" fill={bg} />
      <g stroke={primary} strokeOpacity="0.1" strokeWidth="1">
        <line x1="60" y1="0" x2="60" y2="520" />
        <line x1="360" y1="0" x2="360" y2="520" />
        <circle cx="210" cy="180" r="110" />
      </g>
      <circle
        cx="210"
        cy="180"
        r="82"
        stroke={accent}
        strokeOpacity="0.35"
        strokeDasharray="6 6"
      />
      <path
        d="M168 175C168 134 186 112 210 112C234 112 252 134 252 175C252 212 234 238 210 238C186 238 168 212 168 175Z"
        fill={primary}
        fillOpacity="0.88"
      />
      <path d="M219 136A16 16 0 1 0 219 162A12 12 0 0 1 219 136Z" fill={bg} />
      <path d="M184 173L200 179L184 181Z" fill={bg} />
      <path d="M236 173L220 179L236 181Z" fill={bg} />
      <path
        d="M88 520L116 286L182 254L210 342L238 254L304 286L332 520Z"
        fill={primary}
        fillOpacity="0.82"
      />
      <path d="M182 254L210 342L238 254L226 244L210 264L194 244Z" fill={bg} />
      <path d="M210 278L200 398L210 426L220 398Z" fill={bg} />
      <text
        x="210"
        y="486"
        textAnchor="middle"
        fill={accent}
        fontSize="10"
        letterSpacing="4"
        fontFamily="Inter, sans-serif"
      >
        {isLight ? "MR. KNIGHT · EXECUTIVE" : "MOON KNIGHT · NIGHT OPS"}
      </text>
    </svg>
  );
}

function ProjectMotif({ motif = "eclipse", code = "01", isLight }) {
  const bg = isLight ? "#ECE9E1" : "#0C0E14";
  const stroke = isLight ? "#14161A" : "#D8DCE8";
  const accent = isLight ? "#9E7C3E" : "#B99A61";
  const muted = isLight ? "#525866" : "#858B9B";
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      className="h-full w-full object-cover"
      aria-hidden="true"
    >
      <rect width="800" height="500" fill={bg} />
      <g stroke={stroke} strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="250" x2="800" y2="250" />
        <line x1="400" y1="0" x2="400" y2="500" />
      </g>
      {motif === "eclipse" && (
        <g>
          <circle
            cx="400"
            cy="250"
            r="130"
            stroke={stroke}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            cx="400"
            cy="250"
            r="98"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="10 8"
          />
          <circle
            cx="400"
            cy="250"
            r="68"
            fill={bg}
            stroke={stroke}
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
        </g>
      )}
      {motif === "labyrinth" && (
        <g stroke={stroke} fill="none">
          <circle
            cx="400"
            cy="250"
            r="144"
            strokeOpacity="0.18"
            strokeWidth="1.5"
            strokeDasharray="140 30"
          />
          <circle
            cx="400"
            cy="250"
            r="106"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="80 24"
          />
          <circle
            cx="400"
            cy="250"
            r="66"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <circle cx="400" cy="250" r="14" fill={stroke} fillOpacity="0.75" />
        </g>
      )}
      {motif === "obelisk" && (
        <g>
          <polygon
            points="400,82 448,158 468,420 332,420 352,158"
            fill="none"
            stroke={stroke}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <polygon
            points="400,82 448,158 400,176 352,158"
            fill={accent}
            fillOpacity="0.25"
          />
          <circle
            cx="400"
            cy="228"
            r="24"
            stroke={accent}
            strokeOpacity="0.6"
            strokeWidth="1"
          />
        </g>
      )}
      {motif === "crescent" && (
        <g>
          <circle
            cx="400"
            cy="250"
            r="140"
            stroke={stroke}
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M432 146A108 108 0 1 0 432 354A80 80 0 0 1 432 146Z"
            fill={stroke}
            fillOpacity="0.82"
          />
          <path
            d="M400 94L412 114L400 134L388 114Z"
            stroke={accent}
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </g>
      )}
      <text
        x="34"
        y="464"
        fill={muted}
        fontSize="11"
        letterSpacing="4"
        fontFamily="Inter, sans-serif"
      >
        {code}
      </text>
    </svg>
  );
}

function Tilt3D({
  children,
  className = "",
  maxTilt = 7,
  scale = 1.01,
  glare = false,
}) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
    transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setStyle({
      transform: `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${scale},${scale},${scale})`,
      transition: "transform 0.1s ease-out",
    });
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.14 });
    }
  };

  const handleLeave = () => {
    setStyle({
      transform:
        "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
      transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
    });
    if (glare) setGlarePos((p) => ({ ...p, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, var(--accent-gold), transparent 58%)`,
          }}
        />
      )}
    </div>
  );
}

function MoonKnightHeroArt({ isLight, className = "" }) {
  const hood = isLight ? "#ECEAE4" : "#151822";
  const hoodShade = isLight ? "#D8D4C9" : "#0B0D14";
  const stroke = isLight ? "#14161A" : "#D8DCE8";
  const accent = isLight ? "#9E7C3E" : "#B99A61";
  const eye = isLight ? "#14161A" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mkGlow" cx="50%" cy="42%" r="46%">
          <stop
            offset="0%"
            stopColor={isLight ? "#9E7C3E" : "#D8DCE8"}
            stopOpacity={isLight ? "0.28" : "0.35"}
          />
          <stop
            offset="100%"
            stopColor={isLight ? "#F6F5F1" : "#08090D"}
            stopOpacity="0"
          />
        </radialGradient>
        <linearGradient
          id="mkHoodGrad"
          x1="200"
          y1="68"
          x2="200"
          y2="338"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={hood} />
          <stop offset="100%" stopColor={hoodShade} />
        </linearGradient>
      </defs>

      <circle cx="200" cy="196" r="148" fill="url(#mkGlow)" />

      <path
        d="M84 334L118 228L152 146L200 94L248 146L282 228L316 334L266 312L200 342L134 312Z"
        fill="url(#mkHoodGrad)"
        stroke={stroke}
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      <path
        d="M148 148L200 108L252 148L244 238L200 264L156 238Z"
        fill={isLight ? "#1B1E24" : "#06070B"}
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />

      <path
        d="M166 154L200 130L234 154L228 226L200 248L172 226Z"
        fill={isLight ? "#F8F7F3" : "#D8DCE8"}
        fillOpacity={isLight ? "0.96" : "0.9"}
      />

      <path
        d="M206 142A12 12 0 1 0 206 164A9 9 0 0 1 206 142Z"
        fill={isLight ? "#9E7C3E" : "#08090D"}
      />

      <path d="M174 176L194 183L175 186Z" fill={eye} />
      <path d="M226 176L206 183L225 186Z" fill={eye} />

      <path
        d="M169 198L200 204L231 198M172 214L200 220L228 214"
        stroke={isLight ? "#14161A" : "#08090D"}
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      <path
        d="M210 278A22 22 0 1 0 210 314A16.5 16.5 0 0 1 210 278Z"
        fill={accent}
        fillOpacity="0.92"
      />
    </svg>
  );
}

function HeroRelic3D({ isLight, persona, spinKey, pointer }) {
  const isFufufafa = persona === "fufufafa";
  const ringBorder = isLight ? "rgba(20,22,26,0.22)" : "rgba(216,220,232,0.24)";
  const gold = isLight ? "#9E7C3E" : isFufufafa ? "#E05263" : "#B99A61";
  const tiltX = pointer.y * -14;
  const tiltY = pointer.x * 18;

  return (
    <div
      className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[430px] sm:w-[430px] lg:h-[500px] lg:w-[500px]"
      style={{ perspective: "1300px" }}
      aria-hidden="true"
    >
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
          transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
      >
        <div
          key={spinKey}
          className="mk-relic-spin relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute h-[78%] w-[78%] rounded-full blur-3xl"
            style={{
              transform: "translateZ(-90px)",
              background: isLight
                ? "radial-gradient(circle, rgba(159,126,65,0.2) 0%, rgba(246,245,241,0) 70%)"
                : "radial-gradient(circle, rgba(216,220,232,0.22) 0%, rgba(185,154,97,0.1) 42%, rgba(8,9,13,0) 72%)",
            }}
          />

          <div
            className="mk-orbit-1 absolute h-[92%] w-[92%] rounded-full"
            style={{
              border: `1px solid ${gold}`,
              opacity: isLight ? 0.52 : 0.44,
              transformStyle: "preserve-3d",
              boxShadow: `0 0 28px ${isLight ? "rgba(159,126,65,0.14)" : "rgba(185,154,97,0.16)"}`,
            }}
          >
            <span
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border"
              style={{
                borderColor: gold,
                backgroundColor: "var(--bg-primary)",
              }}
            />
          </div>

          <div
            className="mk-orbit-2 absolute h-[78%] w-[78%] rounded-full"
            style={{
              border: `1.5px dashed ${ringBorder}`,
              transformStyle: "preserve-3d",
            }}
          />

          <div
            className="mk-orbit-3 absolute h-[64%] w-[64%] rounded-full"
            style={{
              border: `1px solid ${ringBorder}`,
              borderTopColor: gold,
              borderBottomColor: gold,
              opacity: 0.78,
              transformStyle: "preserve-3d",
            }}
          />

          <div
            className="absolute flex h-[54%] w-[54%] items-center justify-center rounded-full border"
            style={{
              transform: "translateZ(-24px)",
              borderColor: "var(--border-moon)",
              backgroundColor: isLight
                ? "rgba(255,255,255,0.55)"
                : "rgba(17,19,26,0.55)",
            }}
          />

          <div
            className="relative flex h-[62%] w-[62%] items-center justify-center"
            style={{
              transform: "translateZ(36px)",
              filter: isLight
                ? "drop-shadow(0 18px 34px rgba(20,22,26,0.18))"
                : "drop-shadow(0 20px 44px rgba(216,220,232,0.18))",
            }}
          >
            <img
              src={
                isLight
                  ? "/images/Ksatria%20Bulan.jpg"
                  : isFufufafa
                    ? "/profile/kucing%20(2).jpg"
                    : "/profile/moonight.jpg"
              }
              alt={
                isLight ? "Mr. Knight" : isFufufafa ? "Fufufafa" : "Moon Knight"
              }
              className="h-full w-full rounded-full object-cover object-center border"
              style={{
                borderColor: "var(--accent-gold)",
                boxShadow: isLight
                  ? "0 0 36px rgba(158,124,62,0.28)"
                  : "0 0 42px rgba(216,220,232,0.22)",
              }}
            />
          </div>

          <div
            className="absolute h-[42%] w-[42%] rounded-full border"
            style={{
              transform: "translateZ(72px)",
              borderColor: gold,
              opacity: 0.25,
            }}
          />
          <span
            className="absolute -bottom-7 sm:-bottom-9 text-[9px] uppercase tracking-[0.34em]"
            style={{
              transform: "translateZ(88px)",
              color: gold,
            }}
          >
            {isLight ? "MR. KNIGHT" : isFufufafa ? "FUFUFAFA" : "MOON KNIGHT"}
          </span>
        </div>
      </div>
    </div>
  );
}

function EclipseTransitionVeil({ active, targetPersona }) {
  if (!active) return null;
  const toLight = targetPersona === "mr";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[140] flex items-center justify-center overflow-hidden"
      style={{ perspective: "1400px" }}
    >
      <div
        className="mk-eclipse-veil absolute inset-0"
        style={{
          background: toLight
            ? "radial-gradient(circle at center, rgba(246,245,241,0.92) 0%, rgba(159,126,65,0.22) 48%, rgba(8,9,13,0.45) 100%)"
            : "radial-gradient(circle at center, rgba(8,9,13,0.94) 0%, rgba(185,154,97,0.24) 48%, rgba(246,245,241,0.3) 100%)",
        }}
      />
      <div
        className="mk-eclipse-prism relative flex h-48 w-48 items-center justify-center rounded-full border"
        style={{
          borderColor: toLight ? "#9F7E41" : "#B99A61",
          backgroundColor: toLight
            ? "rgba(246,245,241,0.88)"
            : "rgba(8,9,13,0.88)",
          boxShadow: `0 0 80px ${toLight ? "rgba(159,126,65,0.35)" : "rgba(185,154,97,0.4)"}`,
          transformStyle: "preserve-3d",
        }}
      >
        <MoonLogo
          isLight={toLight}
          persona={targetPersona}
          className="h-16 w-16"
        />
      </div>
    </div>
  );
}

function CertificateModal({ cert, isLight, previewRef, onTutup, onVerify }) {
  useEffect(() => {
    if (!cert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onTutup();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cert, onTutup]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onTutup}
        className="absolute inset-0 transition-opacity"
        style={{
          backgroundColor: isLight
            ? "rgba(20, 22, 26, 0.55)"
            : "rgba(4, 5, 8, 0.84)",
          backdropFilter: "blur(6px)",
        }}
      />

      <div
        className="mk-modal-enter relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border p-5 shadow-2xl sm:p-8"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--accent-gold)",
          color: "var(--text-primary)",
        }}
      >
        <CornerBrackets accent />

        <div
          className="flex items-start justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--accent-gold)" }}
            >
              {cert.code} · {cert.status}
            </p>
            <h3
              id="cert-modal-title"
              className="mt-2 font-display text-2xl font-medium tracking-wide sm:text-3xl"
            >
              {cert.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onTutup}
            aria-label="Tutup certificate preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center border transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            style={{
              borderColor: "var(--border-moon)",
              color: "var(--text-primary)",
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="relative mt-6 overflow-hidden border p-3 text-center sm:p-4"
          style={{
            backgroundColor: "var(--bg-primary)",
            borderColor: "var(--border-moon)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-2 border"
            style={{ borderColor: "var(--accent-gold)", opacity: 0.35 }}
          />
          {cert.image ? (
            <img
              ref={previewRef}
              src={cert.image}
              alt={cert.title}
              className="mk-cert-img-enter relative z-10 mx-auto max-h-[420px] w-full object-contain"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center p-4">
              <div
                className="flex h-12 w-12 items-center justify-center border"
                style={{
                  borderColor: "var(--accent-gold)",
                  color: "var(--accent-gold)",
                }}
              >
                <CrestIcon type={cert.crest} className="h-6 w-6" />
              </div>
              <p
                className="mt-4 text-[10px] uppercase tracking-[0.28em]"
                style={{ color: "var(--text-muted)" }}
              >
                Sertifikat Pencapaian
              </p>
              <p
                className="mt-2 text-xs uppercase tracking-editorial"
                style={{ color: "var(--accent-gold)" }}
              >
                {cert.issuer}
              </p>
              <HorusDivider isLight={isLight} className="my-5 w-48" />
              <p
                className="text-[11px] uppercase tracking-[0.2em]"
                style={{ color: "var(--text-muted)" }}
              >
                Diberikan Kepada
              </p>
              <p
                className="mt-2 font-display text-xl font-semibold tracking-wide sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                {SITE.fullName}
              </p>
              <p
                className="mt-3 max-w-md text-xs leading-6 sm:text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                {cert.description}
              </p>
              <p
                className="mt-5 text-[10px] uppercase tracking-[0.22em]"
                style={{ color: "var(--accent-gold)" }}
              >
                [ Ready for PNG / JPG Scan Replacement ]
              </p>
            </div>
          )}
        </div>

        <div
          className="mt-6 grid grid-cols-1 gap-4 border-y py-5 sm:grid-cols-2"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--text-muted)" }}
            >
              Penerbit
            </p>
            <p className="mt-1 text-sm font-medium">{cert.issuer}</p>
          </div>
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--text-muted)" }}
            >
              Pemilik
            </p>
            <p className="mt-1 text-sm font-medium">{SITE.fullName}</p>
          </div>
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--text-muted)" }}
            >
              Status / Tipe
            </p>
            <p className="mt-1 text-sm">
              {cert.status} — {cert.type}
            </p>
          </div>
          <div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--text-muted)" }}
            >
              ID Kredensial
            </p>
            <p className="mt-1 font-mono text-sm">{cert.credentialId}</p>
          </div>
        </div>

        <div className="mt-5">
          <p
            className="text-[10px] uppercase tracking-editorial"
            style={{ color: "var(--text-muted)" }}
          >
            Keahlian yang Dipelajari
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <li
                key={skill}
                className="border px-3 py-1 text-[10px] uppercase tracking-[0.16em]"
                style={{
                  borderColor: "var(--border-moon)",
                  color: "var(--text-primary)",
                }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onTutup}
            className="border px-6 py-3 text-[11px] uppercase tracking-editorial transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            style={{
              borderColor: "var(--border-moon)",
              color: "var(--text-primary)",
            }}
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onVerify(cert)}
            className="inline-flex items-center gap-2 border px-6 py-3 text-[11px] font-medium uppercase tracking-editorial transition-colors"
            style={{
              backgroundColor: "var(--accent-gold)",
              borderColor: "var(--accent-gold)",
              color: isLight ? "#FFFFFF" : "#08090D",
            }}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Verifikasi Kredensial</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [persona, setPersona] = useState("moon");
  const [bootLoading, setBootLoading] = useState(true);
  const [bootClosing, setBootClosing] = useState(false);
  const [bootFrame, setBootFrame] = useState(0);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const bgmRef = useRef(null);

  useEffect(() => {
    const audio = new Audio("/audio/bgm.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    bgmRef.current = audio;
    return () => {
      audio.pause();
      bgmRef.current = null;
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBootFrame((f) => (f + 1) % 3);
    }, 1000);
    const t1 = setTimeout(() => setBootClosing(true), 2950);
    const t2 = setTimeout(() => setBootLoading(false), 3450);
    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const toggleBgm = () => {
    const audio = bgmRef.current;
    if (!audio) return;
    if (bgmPlaying) {
      audio.pause();
      setBgmPlaying(false);
    } else {
      audio
        .play()
        .then(() => setBgmPlaying(true))
        .catch(() => {
          showToast("Berkas audio belum tersedia di public/audio/bgm.mp3.");
        });
    }
  };
  const isLight = persona === "mr";
  const isFufufafa = persona === "fufufafa";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const heroTextRef = useRef(null);
  const heroRelicRef = useRef(null);
  const heroGlowRef = useRef(null);
  const scrollProgressRef = useRef(null);

  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("ALL");
  const [matrixActive, setMatrixActive] = useState(false);
  const certCardImgRefs = useRef({});
  const modalCertPreviewRef = useRef(null);

  const openCertShared = (cert) => {
    setSelectedCert(cert);
  };
  const [toast, setToast] = useState(null);
  const [spinKey, setSpinKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState("moon");
  const [heroPointer, setHeroPointer] = useState({ x: 0, y: 0 });
  const toastTimer = useRef(null);
  const transTimer = useRef(null);
  const [aboutRef, aboutVisible] = useReveal();
  const [certsRef, certsVisible] = useReveal();
  const [skillsRef, skillsVisible] = useReveal();
  const [projectsRef, projectsVisible] = useReveal();
  const [contactRef, contactVisible] = useReveal();

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      if (transTimer.current) clearTimeout(transTimer.current);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let lastScrolled = false;
    let rafId;

    const applyParallax = (y) => {
      const isNowScrolled = y > 32;
      if (isNowScrolled !== lastScrolled) {
        lastScrolled = isNowScrolled;
        setScrolled(isNowScrolled);
      }
      if (heroTextRef.current) {
        heroTextRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.22, 120)}px, 0)`;
      }
      if (heroRelicRef.current) {
        heroRelicRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.08, 60)}px, 0)`;
      }
      if (scrollProgressRef.current) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const progress = Math.min(1, Math.max(0, y / maxScroll));
        scrollProgressRef.current.style.transform = `scaleX(${progress})`;
      }
      if (heroGlowRef.current) {
        heroGlowRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.04, 40)}px, 0)`;
      }
    };

    lenis.on("scroll", ({ scroll }) => applyParallax(scroll));

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) =>
      document.querySelector(l.href),
    ).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.05 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const applyPersona = (next) => {
    playPersonaSound(next);
    setTransitionTarget(next);
    setIsTransitioning(true);
    setSpinKey((k) => k + 1);
    setPersona(next);
    if (transTimer.current) clearTimeout(transTimer.current);
    transTimer.current = setTimeout(() => setIsTransitioning(false), 760);
  };

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SITE.email).catch(() => {});
    }
    showToast(`Email disalin: ${SITE.email}`);
  }, [showToast]);

  useEffect(() => {
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  const togglePersona = () => {
    const order = ["moon", "mr", "fufufafa"];
    const next = order[(order.indexOf(persona) + 1) % order.length];
    playPersonaSound(next);
    setTransitionTarget(next);
    setIsTransitioning(true);
    setSpinKey((k) => k + 1);
    setPersona(next);
    if (transTimer.current) clearTimeout(transTimer.current);
    transTimer.current = setTimeout(() => setIsTransitioning(false), 760);
  };

  const pointerRaf = useRef(null);
  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (pointerRaf.current) cancelAnimationFrame(pointerRaf.current);
    pointerRaf.current = requestAnimationFrame(() => {
      setHeroPointer({ x, y });
    });
  };

  const handleHeroPointerLeave = () => setHeroPointer({ x: 0, y: 0 });

  const handlePlaceholderClick = (e, label) => {
    e.preventDefault();
    showToast(`Tautan ${label} belum dikonfigurasi.`);
  };

  return (
    <div
      data-persona={persona}
      className="mk-root relative min-h-screen transition-colors duration-500"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        .mk-root[data-persona="moon"] {
          --bg-primary: #08090D;
          --bg-surface: #11131A;
          --bg-band: rgba(17, 19, 26, 0.42);
          --bg-nav: rgba(8, 9, 13, 0.84);
          --text-primary: #D8DCE8;
          --text-muted: #858B9B;
          --accent-gold: #B99A61;
          --border-moon: rgba(216, 220, 232, 0.12);
          --bracket-color: rgba(185, 154, 97, 0.65);
          --hero-fade: #08090D;
        }

        .mk-root[data-persona="mr"] {
          --bg-primary: #F6F5F1;
          --bg-surface: #FFFFFF;
          --bg-band: rgba(255, 255, 255, 0.55);
          --bg-nav: rgba(246, 245, 241, 0.88);
          --text-primary: #14161A;
          --text-muted: #525866;
          --accent-gold: #9E7C3E;
          --border-moon: rgba(20, 22, 26, 0.14);
          --bracket-color: rgba(158, 124, 62, 0.65);
          --hero-fade: #F6F5F1;
        }

        .mk-root[data-persona="fufufafa"] {
          --bg-primary: #0B0A0C;
          --bg-surface: #151218;
          --bg-band: rgba(21, 18, 24, 0.5);
          --bg-nav: rgba(11, 10, 12, 0.88);
          --text-primary: #F1EEF5;
          --text-muted: #9A92A6;
          --accent-gold: #E05263;
          --border-moon: rgba(241, 238, 245, 0.14);
          --bracket-color: rgba(224, 82, 99, 0.65);
          --hero-fade: #0B0A0C;
        }

        html {
          scroll-behavior: auto;
          overflow-x: clip;
        }
        body {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          overflow-x: clip;
          margin: 0;
        }
        .font-display {
          font-family: 'Cinzel', Georgia, serif;
        }
        .tracking-editorial {
          letter-spacing: 0.22em;
        }
        .tracking-wideTitle {
          letter-spacing: 0.08em;
        }
        .mk-orbit-1, .mk-orbit-2, .mk-orbit-3, .mk-relic-spin {
          will-change: transform;
          backface-visibility: hidden;
        }
        .mk-project-card, .mk-cert-card, .mk-skill-card {
          contain: layout paint;
          transform: translateZ(0);
        }
        .film-grain {
          will-change: transform;
          transform: translateZ(0);
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }
        .mk-ease { transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }

        @keyframes mkFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes mkBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        .hero-enter-1 { animation: mkFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both; }
        .hero-enter-2 { animation: mkFadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both; }
        .hero-enter-3 { animation: mkFadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both; }
        .hero-enter-4 { animation: mkFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.36s both; }
        .hero-enter-5 { animation: mkFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.46s both; }
        .hero-enter-6 { animation: mkFadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.56s both; }
        .mk-bob { animation: mkBob 2.2s ease-in-out infinite; }

        .reveal {
          opacity: 0;
          transform: translate3d(0, 22px, 0);
          will-change: opacity, transform;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal.is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
          will-change: auto;
        }

        .mk-skill-card:hover { background-color: var(--bg-surface) !important; }
        .mk-skill-card:hover .mk-skill-bar { transform: scaleX(1) !important; }
        .mk-skill-card:hover .mk-skill-icon { color: var(--accent-gold) !important; }
        .mk-project-card:hover,
        .mk-cert-card:hover { border-color: var(--accent-gold) !important; }
        .mk-project-card:hover .mk-project-art { transform: scale(1.04); }
        .mk-project-card:hover .mk-card-title,
        .mk-cert-card:hover .mk-card-title { color: var(--accent-gold) !important; }

        @keyframes mkOrbit1 {
          0% { transform: rotateX(68deg) rotateY(18deg) rotateZ(0deg); }
          100% { transform: rotateX(68deg) rotateY(18deg) rotateZ(360deg); }
        }
        @keyframes mkOrbit2 {
          0% { transform: rotateX(-52deg) rotateY(32deg) rotateZ(360deg); }
          100% { transform: rotateX(-52deg) rotateY(32deg) rotateZ(0deg); }
        }
        @keyframes mkOrbit3 {
          0% { transform: rotateX(28deg) rotateY(-64deg) rotateZ(0deg); }
          100% { transform: rotateX(28deg) rotateY(-64deg) rotateZ(360deg); }
        }
        @keyframes mkRelicSpin {
          0% { transform: rotateY(0deg) scale(1); }
          50% { transform: rotateY(180deg) scale(1.06); }
          100% { transform: rotateY(360deg) scale(1); }
        }
        @keyframes mkEclipseVeil {
          0% { opacity: 0; transform: scale(0.92); }
          35% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.06); }
        }
        @keyframes mkEclipsePrism {
          0% { opacity: 0; transform: rotateY(-180deg) scale(0.45); }
          40% { opacity: 1; transform: rotateY(0deg) scale(1.08); }
          100% { opacity: 0; transform: rotateY(180deg) scale(0.75); }
        }
        @keyframes mkModal3D {
          0% { opacity: 0; transform: perspective(1200px) rotateX(10deg) translateY(20px) scale(0.96); }
          100% { opacity: 1; transform: perspective(1200px) rotateX(0deg) translateY(0) scale(1); }
        }

        .mk-orbit-1 { animation: mkOrbit1 22s linear infinite; }
        .mk-orbit-2 { animation: mkOrbit2 28s linear infinite; }
        .mk-orbit-3 { animation: mkOrbit3 18s linear infinite; }
        .mk-relic-spin { animation: mkRelicSpin 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1; }
        .mk-eclipse-veil { animation: mkEclipseVeil 0.76s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .mk-eclipse-prism { animation: mkEclipsePrism 0.76s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .mk-modal-enter { animation: mkModal3D 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes mkCertImgEnter {
          0% { opacity: 0; transform: scale(0.94) translate3d(0, 10px, 0); }
          100% { opacity: 1; transform: scale(1) translate3d(0, 0, 0); }
        }
        .mk-cert-img-enter {
          animation: mkCertImgEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.06s both;
          will-change: transform, opacity;
        }
        @keyframes mkBootBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        @keyframes mkBootSlide {
          0% { opacity: 0; transform: translate3d(18px, 0, 0); }
          16% { opacity: 1; transform: translate3d(0, 0, 0); }
          84% { opacity: 1; transform: translate3d(0, 0, 0); }
          100% { opacity: 0; transform: translate3d(-18px, 0, 0); }
        }
        .mk-boot-bar {
          transform-origin: left;
          animation: mkBootBar 2.95s linear forwards;
        }
        .mk-boot-slide {
          will-change: transform, opacity;
          animation: mkBootSlide 1s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        @keyframes mkCursorBlink {
          0%, 48% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .mk-cursor {
          animation: mkCursorBlink 0.9s steps(1, end) infinite;
          will-change: opacity;
        }

        :focus-visible {
          outline: 1px solid var(--accent-gold);
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .hero-enter-1, .hero-enter-2, .hero-enter-3, .hero-enter-4, .hero-enter-5, .hero-enter-6, .mk-bob,
          .mk-orbit-1, .mk-orbit-2, .mk-orbit-3, .mk-relic-spin, .mk-eclipse-veil, .mk-eclipse-prism, .mk-modal-enter {
            animation: none !important; opacity: 1 !important; transform: none !important;
          }
          .reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-0"
        style={{ opacity: isLight ? 0.025 : 0.035 }}
      />

      <div
        ref={scrollProgressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[130] h-[2px] origin-left pointer-events-none"
        style={{
          backgroundColor: "var(--accent-gold)",
          transform: "scaleX(0)",
          willChange: "transform",
        }}
      />
      <MatrixRainOverlay
        active={matrixActive}
        onDone={() => setMatrixActive(false)}
      />
      <StarfieldParticles isLight={isLight} persona={persona} />
      <EclipseTransitionVeil
        active={isTransitioning}
        targetPersona={transitionTarget}
      />

      {bootLoading && (
        <div
          id="mk-boot-curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[160] flex flex-col items-center justify-center px-6 transition-all duration-500"
          style={{
            backgroundColor: "var(--bg-primary)",
            opacity: bootClosing ? 0 : 1,
            transform: bootClosing
              ? "translate3d(0, -18px, 0) scale(1.02)"
              : "translate3d(0, 0, 0) scale(1)",
            pointerEvents: "none",
            willChange: "transform, opacity",
          }}
        >
          {(() => {
            const frames = [
              { src: "/profile/moonight.jpg", label: "MOON KNIGHT" },
              { src: "/images/Ksatria%20Bulan.jpg", label: "MR. KNIGHT" },
              { src: "/profile/kucing%20(2).jpg", label: "FUFUFAFA" },
            ];
            const active = frames[bootFrame % frames.length];
            return (
              <div
                key={bootFrame}
                className="mk-boot-slide flex flex-col items-center gap-4"
              >
                <div
                  className="h-28 w-28 overflow-hidden rounded-full border p-1 sm:h-32 sm:w-32"
                  style={{
                    borderColor: "var(--accent-gold)",
                    boxShadow: "0 0 44px rgba(185, 154, 97, 0.28)",
                  }}
                >
                  <img
                    src={active.src}
                    alt={active.label}
                    className="h-full w-full rounded-full object-cover object-center transition-opacity duration-300"
                  />
                </div>
                <p
                  className="font-display text-xs uppercase tracking-[0.34em]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {active.label}
                </p>
              </div>
            );
          })()}
          <div
            className="mt-7 h-px w-44 overflow-hidden"
            style={{ backgroundColor: "var(--border-moon)" }}
          >
            <div
              className="mk-boot-bar h-full w-full"
              style={{ backgroundColor: "var(--accent-gold)" }}
            />
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[150] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 whitespace-normal border px-4 py-3 text-center text-[10px] uppercase tracking-[0.12em] shadow-2xl sm:whitespace-nowrap sm:px-5 sm:text-[11px] sm:tracking-[0.14em]"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--accent-gold)",
            color: "var(--text-primary)",
          }}
        >
          {toast}
        </div>
      )}

      <CommandTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        persona={persona}
        onSetPersona={applyPersona}
        onCopyEmail={handleCopyEmail}
        onTriggerMatrix={() => setMatrixActive(true)}
      />

      <ProjectModal
        project={selectedProject}
        isLight={isLight}
        onClose={() => setSelectedProject(null)}
        onPlaceholderClick={handlePlaceholderClick}
      />

      <CertificateModal
        previewRef={modalCertPreviewRef}
        cert={selectedCert}
        isLight={isLight}
        onTutup={() => setSelectedCert(null)}
        onVerify={(cert) =>
          showToast(
            `Verifikasi kredensial ${cert.shortPenerbit} (${cert.credentialId}).`,
          )
        }
      />

      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "var(--bg-nav)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid var(--border-moon)"
            : "1px solid transparent",
        }}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-10"
        >
          <a
            href="#home"
            aria-label="Beranda"
            className="group flex items-center transition-colors hover:text-[var(--accent-gold)]"
          >
            <MoonLogo
              isLight={isLight}
              persona={persona}
              className="mk-ease h-8 w-8 sm:h-9 sm:w-9 transition-transform duration-500 group-hover:-rotate-12"
            />
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative py-2 text-[11px] uppercase tracking-editorial transition-colors hover:text-[var(--text-primary)]"
                    style={{
                      color: isActive
                        ? "var(--text-primary)"
                        : "var(--text-muted)",
                    }}
                  >
                    {item.label}
                    <span
                      className="mk-ease absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300"
                      style={{
                        backgroundColor: "var(--accent-gold)",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleBgm}
              aria-label={
                bgmPlaying ? "Mute Moon Knight theme" : "Play Moon Knight theme"
              }
              className="flex h-9 w-9 items-center justify-center border transition-colors duration-300 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              style={{
                backgroundColor: isLight ? "#FFFFFF" : "rgba(17,19,26,0.85)",
                borderColor: bgmPlaying
                  ? "var(--accent-gold)"
                  : "var(--border-moon)",
                color: bgmPlaying
                  ? "var(--accent-gold)"
                  : "var(--text-primary)",
              }}
            >
              {bgmPlaying ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={togglePersona}
              aria-label={`Switch persona from ${isLight ? "Mr. Knight" : isFufufafa ? "Fufufafa" : "Moon Knight"}`}
              className="flex items-center justify-center gap-2 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-[150px]"
              style={{
                backgroundColor: isLight ? "#FFFFFF" : "rgba(17,19,26,0.85)",
                borderColor: "var(--border-moon)",
                color: "var(--text-primary)",
              }}
            >
              {isLight ? (
                <Sun
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent-gold)" }}
                />
              ) : isFufufafa ? (
                <Terminal
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent-gold)" }}
                />
              ) : (
                <Moon
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent-gold)" }}
                />
              )}
              <span className="hidden sm:inline">
                {isLight
                  ? "MR. KNIGHT"
                  : isFufufafa
                    ? "FUFUFAFA"
                    : "MOON KNIGHT"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Tutup menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center border transition-all duration-300 hover:border-[var(--accent-gold)] lg:hidden"
              style={{
                borderColor: menuOpen
                  ? "var(--accent-gold)"
                  : "var(--border-moon)",
                color: menuOpen ? "var(--accent-gold)" : "var(--text-primary)",
              }}
            >
              <span
                className="relative flex h-4 w-4 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: menuOpen ? "rotate(90deg)" : "rotate(0deg)",
                }}
              >
                <Menu
                  className="absolute h-4 w-4 transition-all duration-200"
                  style={{
                    opacity: menuOpen ? 0 : 1,
                    transform: menuOpen ? "scale(0.6)" : "scale(1)",
                  }}
                />
                <X
                  className="absolute h-4 w-4 transition-all duration-200"
                  style={{
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? "scale(1)" : "scale(0.6)",
                  }}
                />
              </span>
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          className="grid overflow-hidden border-b transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden"
          style={{
            gridTemplateRows: menuOpen ? "1fr" : "0fr",
            opacity: menuOpen ? 1 : 0,
            borderColor: menuOpen ? "var(--border-moon)" : "transparent",
            backgroundColor: "var(--bg-nav)",
            backdropFilter: "blur(18px)",
            pointerEvents: menuOpen ? "auto" : "none",
          }}
        >
          <div className="min-h-0 overflow-hidden px-6">
            <ul
              className="divide-y pb-5 pt-1"
              style={{ borderColor: "var(--border-moon)" }}
            >
              {NAV_LINKS.map((item, idx) => (
                <li
                  key={item.href}
                  style={{
                    borderColor: "var(--border-moon)",
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(-12px, 0, 0)",
                    transition:
                      "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: menuOpen ? `${60 + idx * 45}ms` : "0ms",
                  }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between py-3.5 font-display text-sm uppercase tracking-editorial transition-all duration-300 hover:pl-2 hover:text-[var(--accent-gold)]"
                  >
                    <span>{item.label}</span>
                    <span
                      className="font-sans text-[10px] transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main className="relative z-20">
        <section
          id="home"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
          className="relative flex min-h-screen items-center overflow-hidden pt-20"
        >
          <div
            aria-hidden="true"
            ref={heroGlowRef}
            className="pointer-events-none absolute right-[8%] top-[12%] h-[520px] w-[520px] rounded-full blur-2xl"
            style={{
              background: isLight
                ? "radial-gradient(circle, rgba(159,126,65,0.12) 0%, rgba(246,245,241,0) 70%)"
                : "radial-gradient(circle, rgba(216,220,232,0.14) 0%, rgba(17,19,26,0.08) 42%, rgba(8,9,13,0) 72%)",
            }}
          />

          <div
            className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-12"
            ref={heroTextRef}
            style={{
              willChange: "transform",
              transform: "translate3d(0, 0, 0)",
            }}
          >
            <div className="max-w-2xl lg:col-span-7">
              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-wideTitle sm:text-5xl md:text-6xl lg:text-[62px]">
                <span className="hero-enter-2 block">
                  {SITE.heroHeadingLines[0]}
                </span>
                <span className="hero-enter-3 block min-h-[2.12em] sm:min-h-[1.06em]">
                  <TypewriterText
                    phrases={HERO_TYPING_PHRASES}
                    start={bootClosing || !bootLoading}
                  />
                </span>
              </h1>

              <p
                className="hero-enter-4 mt-6 text-xs uppercase tracking-[0.2em] sm:text-[13px]"
                style={{ color: "var(--text-primary)", opacity: 0.88 }}
              >
                {SITE.roleSubtitle}
              </p>

              <p
                className="hero-enter-5 mt-5 max-w-lg text-sm leading-7 sm:text-[15px]"
                style={{ color: "var(--text-muted)" }}
              >
                {SITE.heroDescription}
              </p>

              <div className="hero-enter-6 mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 border px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--text-primary)",
                    borderColor: "var(--text-primary)",
                    color: "var(--bg-primary)",
                  }}
                >
                  <span>Lihat Portofolio</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#certs"
                  className="inline-flex items-center gap-3 border bg-transparent px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial transition-colors duration-300 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  style={{
                    borderColor: "var(--border-moon)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span>Lihat Kredensial</span>
                </a>
              </div>
            </div>

            <div
              ref={heroRelicRef}
              className="flex items-center justify-center lg:col-span-5"
              style={{ willChange: "transform" }}
            >
              <HeroRelic3D
                isLight={isLight}
                persona={persona}
                spinKey={spinKey}
                pointer={heroPointer}
              />
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About"
            className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-editorial transition-colors hover:text-[var(--accent-gold)] md:flex"
            style={{ color: "var(--text-muted)" }}
          >
            <span>Scroll</span>
            <span className="mk-bob">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>
        </section>

        <section
          id="about"
          className="relative border-y py-24 md:py-32"
          style={{
            backgroundColor: "var(--bg-band)",
            borderColor: "var(--border-moon)",
          }}
        >
          <div
            ref={aboutRef}
            className={`reveal mx-auto max-w-7xl px-6 md:px-10 ${aboutVisible ? "is-visible" : ""}`}
          >
            <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p
                  className="text-[11px] uppercase tracking-editorial"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {ABOUT.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-wideTitle sm:text-4xl md:text-5xl">
                  {ABOUT.heading}
                </h2>
              </div>
              <p
                className="text-xs uppercase tracking-[0.18em] md:text-right"
                style={{ color: "var(--text-muted)" }}
              >
                {SITE.fullName} ({SITE.nickname})
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Tilt3D maxTilt={6} glare className="border p-3">
                  <div
                    className="relative"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-moon)",
                    }}
                  >
                    <CornerBrackets />
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={
                          isLight
                            ? "/images/Ksatria%20Bulan.jpg"
                            : isFufufafa
                              ? "/profile/kucing%20(2).jpg"
                              : "/profile/moonight.jpg"
                        }
                        alt={
                          isLight
                            ? "Mr. Knight Portrait"
                            : isFufufafa
                              ? "Fufufafa Portrait"
                              : "Moon Knight Portrait"
                        }
                        className="h-full w-full object-cover object-center transition-all duration-500"
                      />
                    </div>
                    <div
                      className="mt-3 flex items-center justify-between px-1 pb-1 text-[10px] uppercase tracking-editorial"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span>ARCHIVE // 01</span>
                      <span style={{ color: "var(--accent-gold)" }}>
                        {isLight
                          ? "MR. KNIGHT"
                          : isFufufafa
                            ? "FUFUFAFA"
                            : "MOON KNIGHT"}
                      </span>
                    </div>
                  </div>
                </Tilt3D>
              </div>

              <div className="flex flex-col lg:col-span-7 lg:pt-3">
                <p className="font-display text-xl leading-relaxed sm:text-2xl">
                  {ABOUT.intro}
                </p>

                <HorusDivider isLight={isLight} className="my-8" />

                <div
                  className="space-y-4 text-sm leading-7 sm:text-[15px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <p>{ABOUT.journey}</p>
                  <p>{ABOUT.focus}</p>
                </div>

                <blockquote
                  className="mt-9 border-l-2 pl-6"
                  style={{ borderColor: "var(--accent-gold)" }}
                >
                  <p
                    className="text-[11px] uppercase tracking-editorial"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    Filosofi Pribadi
                  </p>
                  <p className="mt-2 font-display text-lg leading-relaxed">
                    &ldquo;{ABOUT.philosophy}&rdquo;
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section
          id="certs"
          className="relative border-b py-20 md:py-28"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <div
            ref={certsRef}
            className={`reveal mx-auto max-w-5xl px-6 md:px-10 ${certsVisible ? "is-visible" : ""}`}
          >
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p
                  className="text-[11px] uppercase tracking-editorial"
                  style={{ color: "var(--accent-gold)" }}
                >
                  PEMBELAJARAN TERVERIFIKASI // 02
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-wideTitle sm:text-4xl md:text-5xl">
                  SERTIFIKAT &amp; KREDENSIAL
                </h2>
              </div>
              <p
                className="max-w-sm text-sm leading-6 md:text-right"
                style={{ color: "var(--text-muted)" }}
              >
                Pilih kartu untuk melihat rincian dan pratinjau dokumen
                sertifikat.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => openCertShared(cert)}
                  className="mk-cert-card group relative flex h-full w-full flex-col justify-between border p-5 text-left transition-colors duration-300 md:p-6"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: cert.featured
                      ? "var(--accent-gold)"
                      : "var(--border-moon)",
                  }}
                >
                  <CornerBrackets accent={cert.featured} />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-editorial"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        <CrestIcon type={cert.crest} className="h-4 w-4" />
                        <span>{cert.shortPenerbit}</span>
                      </span>
                      <span
                        className="border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]"
                        style={{
                          borderColor: cert.featured
                            ? "var(--accent-gold)"
                            : "var(--border-moon)",
                          color: cert.featured
                            ? "var(--accent-gold)"
                            : "var(--text-muted)",
                        }}
                      >
                        {cert.status}
                      </span>
                    </div>

                    {(cert.thumb || cert.image) && (
                      <div
                        className="relative mt-4 flex h-28 w-full items-center justify-center overflow-hidden border p-4 transition-all duration-300 group-hover:border-[var(--accent-gold)] md:h-32"
                        style={{
                          borderColor: "var(--border-moon)",
                          backgroundColor: "#F6F5F1",
                        }}
                      >
                        <img
                          src={cert.thumb || cert.image}
                          alt={cert.issuer}
                          loading="lazy"
                          className="h-full max-h-16 w-auto max-w-[78%] object-contain opacity-95 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <h3 className="mk-card-title mt-5 font-display text-lg font-medium tracking-wide transition-colors sm:text-xl">
                      {cert.title}
                    </h3>
                    <p
                      className="mt-2 text-xs uppercase tracking-[0.16em]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {cert.issuer} · {cert.type}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between border-t pt-4"
                    style={{ borderColor: "var(--border-moon)" }}
                  >
                    <span className="text-[11px] uppercase tracking-editorial transition-colors group-hover:text-[var(--accent-gold)]">
                      Lihat Detail
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gold)]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="relative border-b py-24 md:py-32"
          style={{
            backgroundColor: "var(--bg-band)",
            borderColor: "var(--border-moon)",
          }}
        >
          <div
            ref={skillsRef}
            className={`reveal mx-auto max-w-7xl px-6 md:px-10 ${skillsVisible ? "is-visible" : ""}`}
          >
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p
                  className="text-[11px] uppercase tracking-editorial"
                  style={{ color: "var(--accent-gold)" }}
                >
                  SENJATA MALAM // 03
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-wideTitle sm:text-4xl md:text-5xl">
                  KEAHLIAN & TOOLS
                </h2>
              </div>
              <p
                className="max-w-sm text-sm leading-6 md:text-right"
                style={{ color: "var(--text-muted)" }}
              >
                Teknologi yang saya gunakan dalam pengelolaan server Linux,
                infrastruktur cloud, jaringan komputer, dan laboratorium
                keamanan siber.
              </p>
            </div>

            <div
              className="grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-4"
              style={{
                borderColor: "var(--border-moon)",
                backgroundColor: "var(--border-moon)",
              }}
            >
              {SKILLS.map((skill) => (
                <article
                  key={skill.name}
                  className="mk-skill-card relative flex flex-col justify-between p-7 transition-colors duration-300"
                  style={{ backgroundColor: "var(--bg-primary)" }}
                >
                  <span
                    aria-hidden="true"
                    className="mk-skill-bar mk-ease absolute inset-x-0 top-0 h-px origin-left transition-transform duration-500"
                    style={{
                      backgroundColor: "var(--accent-gold)",
                      transform: "scaleX(0)",
                    }}
                  />

                  <div>
                    <div className="flex items-start justify-between">
                      <span
                        className="text-[10px] tracking-editorial"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {skill.index}
                      </span>
                      <span
                        className="mk-skill-icon transition-colors duration-300"
                        style={{ color: "var(--text-primary)" }}
                      >
                        <CrestIcon type={skill.icon} />
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-lg font-medium tracking-wide">
                      {skill.name}
                    </h3>
                    <p
                      className="mt-1 text-[10px] uppercase tracking-editorial"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      {skill.discipline}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {skill.items.map((item) => (
                        <li
                          key={item}
                          className="border px-2 py-0.5 text-[10px] tracking-wide"
                          style={{
                            borderColor: "var(--border-moon)",
                            color: "var(--text-primary)",
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p
                    className="mt-6 text-xs leading-6"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {skill.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="relative border-b py-24 md:py-32"
          style={{ borderColor: "var(--border-moon)" }}
        >
          <div
            ref={projectsRef}
            className={`reveal mx-auto max-w-7xl px-6 md:px-10 ${projectsVisible ? "is-visible" : ""}`}
          >
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p
                  className="text-[11px] uppercase tracking-editorial"
                  style={{ color: "var(--accent-gold)" }}
                >
                  BERKAS PILIHAN // 04
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-wideTitle sm:text-4xl md:text-5xl">
                  PROYEK SELESAI
                </h2>
              </div>
              <p
                className="max-w-sm text-sm leading-6 md:text-right"
                style={{ color: "var(--text-muted)" }}
              >
                Kumpulan proyek rekayasa sistem, skrip otomatisasi, dan
                dokumentasi laboratorium keamanan siber yang telah diselesaikan.
              </p>
            </div>

            <div className="mb-10 flex flex-wrap items-center gap-2">
              {PROJECT_FILTER_TABS.map((tab) => {
                const active = projectFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setProjectFilter(tab)}
                    className="border px-4 py-2 text-[10px] font-medium uppercase tracking-editorial transition-colors duration-300"
                    style={{
                      borderColor: active
                        ? "var(--accent-gold)"
                        : "var(--border-moon)",
                      backgroundColor: active
                        ? "var(--accent-gold)"
                        : "transparent",
                      color: active
                        ? isLight
                          ? "#FFFFFF"
                          : "#08090D"
                        : "var(--text-muted)",
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {PROJECTS.filter(
                (pr) =>
                  projectFilter === "ALL" ||
                  PROJECT_FILTER_MAP[pr.id] === projectFilter,
              ).map((project, idx) => {
                const isFullWidth = project.featured;
                const colSpan = isFullWidth
                  ? "lg:col-span-12"
                  : "lg:col-span-6";
                const reverseOrder = idx === PROJECTS.length - 1 && isFullWidth;

                const metaLinks = (
                  <div
                    className="mt-7 flex flex-wrap items-center gap-6 border-t pt-5"
                    style={{ borderColor: "var(--border-moon)" }}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={
                          project.liveUrl?.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          project.liveUrl?.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!project.liveUrl?.startsWith("http")) {
                            handlePlaceholderClick(
                              e,
                              `${project.title} Demo Langsung`,
                            );
                          }
                        }}
                        className="inline-flex items-center gap-2 text-[11px] uppercase tracking-editorial transition-colors hover:text-[var(--accent-gold)]"
                      >
                        <span>Demo Langsung</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target={
                        project.githubUrl?.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        project.githubUrl?.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!project.githubUrl?.startsWith("http")) {
                          handlePlaceholderClick(
                            e,
                            `${project.title} Kode Sumber`,
                          );
                        }
                      }}
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-editorial transition-colors hover:text-[var(--text-primary)]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Kode Sumber</span>
                    </a>
                  </div>
                );

                return (
                  <div key={project.id} className={colSpan}>
                    <Tilt3D maxTilt={4} glare className="h-full">
                      <article
                        onClick={() => setSelectedProject(project)}
                        className="mk-project-card relative h-full cursor-pointer border p-4 transition-colors duration-300 sm:p-5"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-moon)",
                        }}
                      >
                        <CornerBrackets />

                        {isFullWidth ? (
                          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
                            <div
                              className={`relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[320px] ${reverseOrder ? "lg:order-2" : ""}`}
                            >
                              <div className="mk-project-art mk-ease h-full w-full transition-transform duration-700">
                                {project.image ? (
                                  <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-full w-full object-cover object-center"
                                  />
                                ) : (
                                  <ProjectMotif
                                    motif={project.motif}
                                    code={project.code}
                                    isLight={isLight}
                                  />
                                )}
                              </div>
                            </div>
                            <div
                              className={`flex flex-col justify-between py-2 lg:col-span-5 lg:px-4 ${reverseOrder ? "lg:order-1" : ""}`}
                            >
                              <div>
                                <div
                                  className="flex items-center justify-between text-[10px] uppercase tracking-editorial"
                                  style={{ color: "var(--text-muted)" }}
                                >
                                  <ScrambleText
                                    text={project.code}
                                    style={{ color: "var(--accent-gold)" }}
                                  />
                                  <span>{project.year}</span>
                                </div>
                                <p
                                  className="mt-4 text-[11px] uppercase tracking-editorial"
                                  style={{ color: "var(--text-muted)" }}
                                >
                                  {project.category}
                                </p>
                                <h3 className="mk-card-title mt-2 font-display text-2xl font-medium tracking-wide transition-colors sm:text-3xl">
                                  {project.title}
                                </h3>
                                <p
                                  className="mt-4 text-sm leading-7"
                                  style={{ color: "var(--text-muted)" }}
                                >
                                  {project.description}
                                </p>
                              </div>
                              <div>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                  {project.tech.map((t) => (
                                    <li
                                      key={t}
                                      className="border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]"
                                      style={{
                                        borderColor: "var(--border-moon)",
                                      }}
                                    >
                                      {t}
                                    </li>
                                  ))}
                                </ul>
                                {metaLinks}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <div className="relative aspect-[16/10] w-full overflow-hidden">
                                <div className="mk-project-art mk-ease h-full w-full transition-transform duration-700">
                                  {project.image ? (
                                    <img
                                      src={project.image}
                                      alt={project.title}
                                      className="h-full w-full object-cover object-center"
                                    />
                                  ) : (
                                    <ProjectMotif
                                      motif={project.motif}
                                      code={project.code}
                                      isLight={isLight}
                                    />
                                  )}
                                </div>
                              </div>
                              <div
                                className="mt-6 flex items-center justify-between text-[10px] uppercase tracking-editorial"
                                style={{ color: "var(--text-muted)" }}
                              >
                                <ScrambleText
                                  text={project.code}
                                  style={{ color: "var(--accent-gold)" }}
                                />
                                <span>{project.year}</span>
                              </div>
                              <p
                                className="mt-3 text-[11px] uppercase tracking-editorial"
                                style={{ color: "var(--text-muted)" }}
                              >
                                {project.category}
                              </p>
                              <h3 className="mk-card-title mt-2 font-display text-xl font-medium tracking-wide transition-colors sm:text-2xl">
                                {project.title}
                              </h3>
                              <p
                                className="mt-3 text-sm leading-7"
                                style={{ color: "var(--text-muted)" }}
                              >
                                {project.description}
                              </p>
                            </div>
                            <div>
                              <ul className="mt-5 flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                  <li
                                    key={t}
                                    className="border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]"
                                    style={{
                                      borderColor: "var(--border-moon)",
                                    }}
                                  >
                                    {t}
                                  </li>
                                ))}
                              </ul>
                              {metaLinks}
                            </div>
                          </div>
                        )}
                      </article>
                    </Tilt3D>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="relative py-24 md:py-32">
          <div
            ref={contactRef}
            className={`reveal relative z-10 mx-auto max-w-5xl px-6 md:px-10 ${contactVisible ? "is-visible" : ""}`}
          >
            <div className="text-center">
              <p
                className="text-[11px] uppercase tracking-editorial"
                style={{ color: "var(--accent-gold)" }}
              >
                SALURAN TERBUKA // 05
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-wideTitle sm:text-5xl md:text-6xl">
                MARI BERKOLABORASI.
              </h2>
              <p
                className="mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-[15px]"
                style={{ color: "var(--text-muted)" }}
              >
                Terbuka untuk diskusi mengenai cloud engineering, infrastruktur
                jaringan, keamanan siber, maupun kolaborasi pengembangan
                perangkat lunak. Silakan hubungi saya melalui tautan berikut.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${SITE.email}`}
                  
                  className="group inline-flex items-center gap-3 border px-8 py-4 text-[11px] font-medium uppercase tracking-editorial transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--accent-gold)",
                    borderColor: "var(--accent-gold)",
                    color: isLight ? "#FFFFFF" : "#08090D",
                  }}
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <HorusDivider isLight={isLight} className="my-14" />

            <div
              className="divide-y border-y"
              style={{ borderColor: "var(--border-moon)" }}
            >
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!social.href.startsWith("http") && !social.href.startsWith("mailto:")) handlePlaceholderClick(e, social.label); }}
                  className="group flex flex-col gap-2 py-5 transition-colors hover:bg-[var(--bg-surface)] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                  style={{ borderColor: "var(--border-moon)" }}
                >
                  <div className="flex items-center gap-4">
                    <span style={{ color: "var(--accent-gold)" }}>
                      {social.type === "github" && <GithubIcon />}
                      {social.type === "linkedin" && <LinkedinIcon />}
                      {social.type === "instagram" && <InstagramIcon />}
                      {social.type === "email" && <Mail className="h-4 w-4" />}
                    </span>
                    <span className="font-display text-sm uppercase tracking-editorial">
                      {social.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pl-8 sm:pl-0">
                    <span
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {social.handle}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gold)]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer
        className="border-t py-12"
        style={{ borderColor: "var(--border-moon)" }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2.5">
              <MoonLogo
                isLight={isLight}
                persona={persona}
                className="h-5 w-5"
              />
              <span className="font-display text-xs font-semibold uppercase tracking-editorial">
                {SITE.brandName}
              </span>
            </div>
            <p
              className="text-[10px] uppercase tracking-editorial"
              style={{ color: "var(--accent-gold)" }}
            >
              {SITE.footerTagline}
            </p>
          </div>

          <div
            className="flex items-center gap-5"
            style={{ color: "var(--text-muted)" }}
          >
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!social.href.startsWith("http") && !social.href.startsWith("mailto:")) handlePlaceholderClick(e, social.label); }}
                aria-label={social.label}
                className="transition-colors hover:text-[var(--accent-gold)]"
              >
                {social.type === "github" && <GithubIcon />}
                {social.type === "linkedin" && <LinkedinIcon />}
                {social.type === "instagram" && <InstagramIcon />}
                {social.type === "email" && <Mail className="h-4 w-4" />}
              </a>
            ))}
          </div>

          <div
            className="flex items-center gap-5 text-[10px] uppercase tracking-editorial"
            style={{ color: "var(--text-muted)" }}
          >
            <span>&copy; 2026 {SITE.copyrightName}</span>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center border transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              style={{
                borderColor: "var(--border-moon)",
                color: "var(--text-primary)",
              }}
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
