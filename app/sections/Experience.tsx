'use client'

const milestones = [
  {
    year: '2022 – 2024',
    title: 'Foundations in Thane',
    subtitle: 'Carmel High School (S.S.C. 84%) & Gurukul Vidyapeeth Jr. College (H.S.C. PCM with CS, 74.67%)',
    detail: 'Built strong fundamentals in Physics, Mathematics, and Computer Science before entering engineering.',
  },
  {
    year: 'OCT 2024 – PRESENT',
    title: 'Private Tutor (Freelance)',
    subtitle: 'Thane, Maharashtra • 50+ Students Mentored',
    detail: 'Mentoring students in Science, Mathematics, and Computer Science through structured visual notes and 1-on-1 sessions.',
  },
  {
    year: '2024 – PRESENT',
    title: 'B.E. Computer Engineering (A&R Minor)',
    subtitle: "VPM's College of Engineering, Thane (Mumbai Univ.) • Pursuing 3rd Year",
    detail: 'Specializing in Automation & Robotics alongside MERN Stack and Android App Development certifications.',
  },
  {
    year: '2026',
    title: 'India Automation Games — Rank 28th',
    subtitle: 'ISA Maharashtra Section • 3-Member Team',
    detail: 'Competed across PLC, Hydraulics, Robotics, LabVIEW, and Control System Design challenges. Also won 1st Prize for Fire Ends Here and Consolation Prize for SentinelX.',
  },
  {
    year: 'JUNE 2026',
    title: 'Junior Developer Intern',
    subtitle: 'Skaizon Solutions Pvt. Ltd. (Hybrid)',
    detail: 'Built MERN-stack web apps (React.js, Next.js), integrated REST APIs, and contributed to a cross-platform Flutter app, delivering modules on time.',
  },
  {
    year: 'NEXT',
    title: 'Industrial Automation, Robotics & Embedded Systems',
    subtitle: 'Engineering scalable PLC, IoT telemetry, and autonomous control systems',
    detail: 'Focused on industrial automation, embedded hardware architecture, and real-world safety & predictive-maintenance systems.',
    highlight: true,
  },
]

export default function Experience() {
  return (
    <section id="journey" className="bg-obsidian py-20 md:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1] mb-14">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-ash">
            <span className="w-2 h-2 bg-terra inline-block" />
            <span>04 / JOURNEY &amp; CREDENTIALS</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-dim">
            EDUCATION &middot; EXPERIENCE &middot; MILESTONES
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-bone font-normal">
              Started with code.{' '}
              <span className="italic font-light block">Moved toward machines.</span>
            </h2>
            <p className="text-[15px] text-ash leading-relaxed">
              Every step — from tutoring 50+ students and shipping production web/Flutter apps to building fire-fighting robots and mining IoT nodes — shapes how I engineer systems.
            </p>

            <div className="border-t border-white/[0.1] pt-5 space-y-2">
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
                CERTIFICATIONS
              </span>
              <p className="text-[13px] font-mono text-bone">
                Web Development (MERN Stack) &mdash; VPM&apos;s COE
              </p>
              <p className="text-[13px] font-mono text-bone">
                Android App Development &mdash; VPM&apos;s COE
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 relative pl-7 border-l border-white/[0.12] space-y-10">
            {milestones.map((m) => (
              <div key={m.year + m.title} className="relative">
                <span
                  className={`absolute -left-[32px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                    m.highlight
                      ? 'bg-terra border-terra'
                      : 'bg-obsidian border-white/40'
                  }`}
                />
                <span
                  className={`block text-[10px] font-mono uppercase tracking-[0.16em] mb-1 ${
                    m.highlight ? 'text-terra' : 'text-dim'
                  }`}
                >
                  {m.year}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-bone">
                  {m.title}
                </h3>
                <p className="text-[12px] font-mono text-ash mt-1 mb-2">
                  {m.subtitle}
                </p>
                <p className="text-[14px] text-dim leading-relaxed">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
