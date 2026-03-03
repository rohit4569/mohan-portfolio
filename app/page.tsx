// app/page.tsx  (Next.js App Router)
// Tailwind required. This page recreates the *layout + vibe* of your reference image,
// but with your resume content. Replace placeholder links + image paths.
"use client";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] text-[#f3eadb]">
      <TopNav />

      {/* ===== HERO (dark green + big PORTFOLIO) ===== */}
      <section className="relative bg-[#2f4a3b] overflow-hidden">
        {/* top spacing */}
        <div className="mx-auto max-w-6xl px-6 pt-10 pb-20">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rotate-45 bg-[#f4b000]" />
              <span className="font-semibold tracking-wide">Mohan Vighnai Rohit Reddy Goluguri</span>
            </div>

            <nav className="hidden sm:flex items-center gap-10 text-sm opacity-90">
              <a className="hover:opacity-100 opacity-80" href="#about">About</a>
              <a className="hover:opacity-100 opacity-80" href="#resume">Resume</a>
              <a className="hover:opacity-100 opacity-80" href="#work">Work</a>
              <a
                className="rounded-full bg-[#f4b000] px-4 py-2 text-[#1b1b1b] font-semibold hover:opacity-90"
                href="#contact"
              >
                Get in touch!
              </a>
            </nav>
          </div>

          {/* Big “PORTFOLIO” */}
          <div className="relative mt-10 sm:mt-14">
            <h1 className="text-[56px] sm:text-[88px] md:text-[110px] leading-[0.9] font-black tracking-tight">
              PORTFOLIO
            </h1>

            {/* Outline repeat behind (mimics the reference) */}
            <div className="pointer-events-none select-none absolute left-0 top-[58%] hidden md:block">
              <p className="text-[120px] leading-[0.85] font-black tracking-tight text-transparent strokeText">
                PORTFOLIO
              </p>
              <p className="text-[120px] leading-[0.85] font-black tracking-tight text-transparent strokeText -mt-6">
                PORTFOLIO
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            {/* left image block */}
            <div className="md:col-span-5 relative">
              <div className="absolute -left-6 top-6 hidden md:block">
                <Star />
              </div>

              <div className="bg-[#b56a3c] p-4 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                {/* Replace with your photo */}
                <img
                  src="/me.png"
                  alt="Portrait"
                  className="h-[320px] w-full object-cover rounded-lg grayscale blur-[0.5px]"
                />
              </div>

              <p className="mt-4 text-xs leading-5 opacity-85 max-w-sm">
              I am an analytical thinker who bridges data and business strategy. 
              My work combines advanced SQL, Python, and large-scale data processing to uncover patterns, 
              validate hypotheses, and translate insights into actionable recommendations. Whether building dashboards, 
              designing dimensional models, or optimizing pipelines, I focus on clarity, measurable impact, 
              and enabling teams to make confident, data-backed decisions.
              </p>
            </div>

            {/* right info block */}
            <div className="md:col-span-7 relative">
              {/* <div className="flex flex-wrap gap-2 mb-5">
                <Tag></Tag>
                <Tag></Tag>
                <Tag></Tag>
                <Tag></Tag>
                <Tag></Tag>
              </div> */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm opacity-80">Name:</p>
                  <p className="font-semibold">Mohan Vighnai Rohit Reddy Goluguri</p>
                </div>
                <div>
                  <p className="text-sm opacity-80">Contact:</p>
                  <p className="font-semibold">mgolugur@gmu.edu</p>
                </div>
                <div>
                  <p className="text-sm opacity-80">LinkedIn:</p>
                  <p className="font-semibold">www.linkedin.com/in/mohan-vighnai-rohit-reddy-goluguri</p>
                </div>
                <div>
                  <p className="text-sm opacity-80">GitHub:</p>
                  <p className="font-semibold">github.com/your-handle</p>
                </div>
              </div>

              {/* Bottom “scroll down” circle */}
              {/* <div className="absolute left-1/2 -translate-x-1/2 -bottom-10">
                <a
                  href="#about"
                  className="h-24 w-24 rounded-full bg-[#f4b000] text-[#1b1b1b] flex items-center justify-center text-sm font-semibold shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:opacity-90"
                >
                  Scroll
                  <br />
                  down
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECOND SECTION (beige) ===== */}
      <section id="about" className="bg-[#efe6d8] text-[#121212]">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          {/* top nav mimic */}
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rotate-45 bg-[#f4b000]" />
              <span className="font-semibold tracking-wide">Mohan Vighnai Rohit Reddy Goluguri</span>
            </div>

            <div className="hidden sm:flex items-center gap-10 text-sm opacity-90">
              <a className="hover:opacity-100 opacity-80" href="#about">About</a>
              <a className="hover:opacity-100 opacity-80" href="#work">Work</a>
              <a
                className="rounded-full bg-[#f4b000] px-4 py-2 text-[#1b1b1b] font-semibold hover:opacity-90"
                href="#contact"
              >
                Get in touch!
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Hello text */}
            <div className="lg:col-span-6">
              <h2 className="text-[44px] sm:text-[56px] leading-[0.95] font-black">
                Hello,
                <br />
                I’m Rohit!
              </h2>

              <p className="mt-6 text-sm leading-6 opacity-85 max-w-xl">
              I’m a data engineer passionate about building scalable systems that turn massive datasets into intelligent decisions. 
              From distributed Spark pipelines to real-time streaming architectures, I design solutions that transform 
              raw data into measurable business impact. I’m currently seeking entry-level and internship opportunities 
              where I can contribute to building high-performance data and analytics systems.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-[#f0743e] px-5 py-3 text-white font-semibold hover:opacity-90"
                  href="#resume"
                >
                  <span className="inline-block h-4 w-4 rounded-full bg-white/20" />
                  View Resume
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-3 font-semibold hover:bg-black/5"
                  href="#work"
                >
                  See Projects
                </a>
              </div>

              {/* Education */}
              <div className="mt-12">
                <SectionTitle>Education</SectionTitle>

                <TimelineItem
                  year="2024–2025"
                  title="M.S. Information Systems"
                  org="George Mason University, Fairfax, VA"
                />
                <TimelineItem
                  year="2023–2024"
                  title="M.S. Data Analytics Engineering"
                  org="George Mason University, Fairfax, VA"
                />
                <TimelineItem
                  year="2019–2023"
                  title="B.Tech Computer Science Engineering"
                  org="VIT, India"
                />
              </div>

              {/* Experience card (yellow) */}
              <div className="mt-10 rounded-2xl bg-[#f4b000] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
                <h3 className="text-2xl font-black">Experience</h3>

                <div className="mt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold">Data Analyst</p>
                      <p className="text-sm opacity-80">Serin Formulations — Hyderabad, India</p>
                    </div>
                    <p className="text-sm font-semibold">May 2022 – May 2023</p>
                  </div>

                  <ul className="mt-4 list-disc pl-5 text-sm leading-6">
                    <li>Built distributed PySpark pipelines for clinical/sales/supply chain data (100K–Millions rows), reducing processing time by 35%.</li>
                    <li>Designed ELT workflows using Python, SQL, and Airflow; integrated structured + semi-structured sources into Snowflake.</li>
                    <li>Developed star-schema dimensional models improving query performance by 40% for BI + ML use cases.</li>
                  </ul>

                  {/* <div className="mt-5 flex flex-wrap gap-2">
                    <Pill>#Ownership</Pill>
                    <Pill>#DataEngineering</Pill>
                    <Pill>#ScalableSystems</Pill>
                    <Pill>#ProblemSolving</Pill>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Right: photo + contact + skills */}
            <div className="lg:col-span-6">
              <div className="relative">
                {/* Replace with your photo */}
                {/* <img
                  src="/me-color.jpg"
                  alt="Portrait"
                  className="w-full max-w-[420px] mx-auto rounded-2xl object-cover shadow-[0_18px_45px_rgba(0,0,0,0.18)]"
                /> */}

                {/* floating yellow pills like reference */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-4 flex gap-4 whitespace-nowrap">

                  <a
                    href="https://www.credly.com/badges/273bee37-2313-4b00-8bca-c6c460479cda/linked_in_profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#f4b000] px-5 py-2 text-xs font-bold shadow transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
                  >
                    AWS Certified Data Engineer – Associate
                  </a>

                  <a
                    href="https://drive.google.com/file/d/1SMCds1ElLPlPN5bbY29rc2e1qwZZDZkW/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#f4b000] px-5 py-2 text-xs font-bold shadow transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
                  >
                    SQL Certification
                  </a>

                  <a
                    href="https://www.linkedin.com/learning/certificates/f1357230f5ee7e5ebdc625ec5b94a5afd98abeded82e67cd242267c8b01a7491?trk=share_certificate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#f4b000] px-5 py-2 text-xs font-bold shadow transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
                  >
                    Excel: VLOOKUP & XLOOKUP
                  </a>

                </div>

                {/* contact card */}
                <div className="mt-8 bg-black text-white rounded-2xl p-6 max-w-[420px] mx-auto shadow-[0_18px_45px_rgba(0,0,0,0.18)]">
                  <h4 className="text-2xl font-black">Contact</h4>
                  <div className="mt-3 space-y-2 text-sm opacity-90">
                    <p>📍 Fairfax, VA</p>
                    <p>✉️ mgolugur@gmu.edu</p>
                    <p>📞 +1 (571) 604-2562</p>
                    <p>🔗 LinkedIn / GitHub</p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div id="resume" className="mt-12">
                <SectionTitle>Technical skills</SectionTitle>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <SkillBlock title="Big Data">
                    Apache Spark • Spark SQL • MLlib • Hive • HDFS • Databricks
                  </SkillBlock>
                  <SkillBlock title="Machine Learning & Stats">
                    Logistic Regression • Random Forest • Gradient Boosting • Anomaly Detection • Cross-Validation • AUC/F1 • Hypothesis Testing
                  </SkillBlock>
                  <SkillBlock title="Data Engineering">
                    ETL/ELT • Airflow • Snowflake • Dimensional Modeling • Data Quality Checks
                  </SkillBlock>
                  <SkillBlock title="Cloud & DevOps">
                    AWS (S3, EC2, IAM) • Terraform • GitHub Actions • Docker
                  </SkillBlock>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  <Pill>Python</Pill>
                  <Pill>SQL (CTEs, Window)</Pill>
                  <Pill>R</Pill>
                  <Pill>Tableau</Pill>
                  <Pill>Power BI</Pill>
                  <Pill>Linux</Pill>
                </div>

                <div className="mt-10">
                  <SectionTitle>Languages</SectionTitle>
                  <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-bold">English</p>
                      <p className="opacity-70">Fluent</p>
                    </div>
                    <div>
                      <p className="font-bold">Hindi</p>
                      <p className="opacity-70">Fluent</p>
                    </div>
                    <div>
                      <p className="font-bold">Telugu</p>
                      <p className="opacity-70">Native</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative “RESUME” outline like reference */}
              <div className="mt-12 hidden md:block">
                <p className="text-[90px] leading-[0.85] font-black text-transparent strokeTextDark">
                  RESUME
                </p>
                <p className="text-[90px] leading-[0.85] font-black text-transparent strokeTextDark -mt-6">
                  RESUME
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WORK / PROJECTS SECTION ===== */}
      <section id="work" className="bg-[#efe6d8] text-[#121212] border-t border-black/10">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl font-black">Projects</h2>
              <p className="mt-2 text-sm opacity-70">Big Data + ML projects built to scale.</p>
            </div>
            <a
              className="rounded-full bg-black text-white px-5 py-3 text-sm font-semibold hover:opacity-90"
              href="#contact"
            >
              Contact me
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard
              title="Distributed Customer Churn Prediction System"
              tech="Python • PySpark • SparkSQL • MLlib • AWS S3/HDFS"
              bullets={[
                "Processed 1M+ customer records with distributed cleaning, partitioning, and SparkSQL analytics.",
                "Trained LR/RF/GBT models with CV + tuning; produced churn probability risk scores.",
                "Benchmarked local vs cluster; optimized using caching and repartitioning.",
              ]}
            />
            <ProjectCard
              title="Real-Time Fraud Detection System"
              tech="Kafka • Spark Structured Streaming • Hive • HDFS • MLlib"
              bullets={[
                "Streamed 500K–2M transactions via Kafka; low-latency distributed processing with Spark Streaming.",
                "Built anomaly detection scoring and persisted flagged events to Hive/HDFS.",
                "Improved throughput via checkpointing, partition tuning, and stateful processing.",
              ]}
            />
            <ProjectCard
              title="Credit Card Spend Analysis & Customer Segmentation"
              tech="Python • SQL • Tableau • Snowflake"
              bullets={[
                "Segmented customers based on spend/frequency behavior; 15%+ projected ROI impact.",
                "Built Tableau dashboards translating insights into stakeholder-ready recommendations.",
                "Validated segments with statistical checks to ensure reliability.",
              ]}
            />
            {/* <ProjectCard
              title="(Optional) Add One More Project"
              tech="Replace with your next best project"
              bullets={[
                "Add a pipeline / dashboard / experiment here to fill the grid nicely.",
                "If you want, I can create a 4th project that matches Amazon DS internship.",
                "Example: VOC/NPS sentiment mining at scale, or A/B testing simulator.",
              ]}
            /> */}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="bg-[#101010] text-[#f3eadb]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-4xl font-black">Get in touch</h2>
          <p className="mt-3 text-sm opacity-80 max-w-2xl">
            Want to discuss internships, projects, or collaboration? Send a message and I’ll reply quickly.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 rounded-2xl bg-[#1a1a1a] p-6">
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const formData = new FormData(form);

                const payload = {
                  name: formData.get("name"),
                  email: formData.get("email"),
                  message: formData.get("message"),
                };

                try {
                  const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });

                  const data = await res.json();

                  if (res.ok && data?.success) {
                    alert("Message sent!");
                    form.reset();
                  } else {
                    alert("Failed to send. Check console.");
                    console.error("API error:", data);
                  }
                } catch (err) {
                  alert("Network error. Check console.");
                  console.error(err);
                }
              }}
            >
              <input
                name="name"
                required
                className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-[#f4b000]"
                placeholder="Your name"
              />

              <input
                name="email"
                type="email"
                required
                className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-[#f4b000]"
                placeholder="Your email"
              />

              <textarea
                name="message"
                required
                className="w-full rounded-xl bg-black/30 px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-[#f4b000] min-h-[140px]"
                placeholder="Message"
              />

              <button
                type="submit"
                className="rounded-full bg-[#f4b000] px-6 py-3 font-semibold text-[#1b1b1b] hover:opacity-90"
              >
                Send message
              </button>
            </form>
            </div>

            <div className="md:col-span-5 rounded-2xl bg-[#1a1a1a] p-6">
              <h3 className="text-2xl font-black">Quick links</h3>
              <div className="mt-4 space-y-2 text-sm">
                <p>✉️ <span className="opacity-80">mgolugur@gmu.edu</span></p>
                <p>📞 <span className="opacity-80">+1 (571) 604-2562</span></p>
                <p>🔗 <span className="opacity-80">LinkedIn</span></p>
                <p>💻 <span className="opacity-80">GitHub</span></p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Tag>Open to Internships</Tag>
                <Tag>Data Science</Tag>
                <Tag>Big Data</Tag>
                <Tag>ML</Tag>
              </div>
            </div>
          </div>

          <footer className="mt-12 text-xs opacity-60">
            © {new Date().getFullYear()} Mohan Vighnai Rohit Reddy Goluguri — Built with Next.js + Tailwind
          </footer>
        </div>
      </section>

      {/* Inline “stroke text” styles */}
      <style>{`
        .strokeText {
          -webkit-text-stroke: 2px rgba(244, 176, 0, 0.55);
          text-shadow: none;
        }
        .strokeTextDark {
          -webkit-text-stroke: 2px rgba(0,0,0,0.25);
          text-shadow: none;
        }
      `}</style>
    </main>
  );
}

/* ---------- components ---------- */

function TopNav() {
  return (
    <div className="sticky top-0 z-50 bg-[#2f4a3b]/90 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rotate-45 bg-[#f4b000]" />
          <span className="font-semibold tracking-wide text-[#f3eadb]">Mohan Vighnai Rohit Reddy Goluguri</span>
        </div>
        <nav className="hidden sm:flex items-center gap-10 text-sm text-[#f3eadb]/90">
          <a className="hover:text-[#f3eadb]" href="#about">About</a>
          <a className="hover:text-[#f3eadb]" href="#resume">Resume</a>
          <a className="hover:text-[#f3eadb]" href="#work">Work</a>
          <a className="rounded-full bg-[#f4b000] px-4 py-2 text-[#1b1b1b] font-semibold hover:opacity-90" href="#contact">
            Get in touch!
          </a>
        </nav>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-3 w-3 rotate-45 bg-[#f4b000]" />
      <h3 className="text-2xl font-black">{children}</h3>
    </div>
  );
}

function TimelineItem({ year, title, org }: { year: string; title: string; org: string }) {
  return (
    <div className="mt-5 flex gap-4">
      <div className="mt-1 h-3 w-3 rotate-45 bg-[#f4b000] shrink-0" />
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <p className="font-bold">{year}</p>
          <div className="text-right">
            <p className="font-semibold">{title}</p>
            <p className="text-sm opacity-70">{org}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/60 p-5 border border-black/10">
      <p className="font-black">{title}</p>
      <p className="mt-2 text-sm leading-6 opacity-80">{children}</p>
    </div>
  );
}

function ProjectCard({ title, tech, bullets }: { title: string; tech: string; bullets: string[] }) {
  return (
    <div className="rounded-2xl bg-white/70 border border-black/10 p-6 hover:bg-white transition">
      <h3 className="text-xl font-black">{title}</h3>
      <p className="mt-2 text-xs opacity-70">{tech}</p>
      <ul className="mt-4 list-disc pl-5 text-sm leading-6 opacity-90">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {/* <Tag>Case Study</Tag> */}
        <Tag>GitHub</Tag>
        {/* <Tag>Demo</Tag> */}
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#f3eadb]">
      {children}
    </span>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/85 text-white px-4 py-2 text-xs font-semibold">
      {children}
    </span>
  );
}

function Star() {
  return (
    <div className="relative">
      <div className="h-10 w-10 bg-[#f4b000] rotate-45 rounded-sm" />
      <div className="absolute -right-6 top-10 h-4 w-4 bg-[#f4b000] rotate-45 rounded-sm opacity-80" />
    </div>
  );
}
