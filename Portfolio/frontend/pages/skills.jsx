import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript' },
        { name: 'C' },
      ],
    },
    {
      title: 'Library and Frameworks',
      skills: [
        { name: 'React' },
        { name: 'Tailwind' },
      ],
    },
    {
      title: 'Version Control',
      skills: [
        { name: 'Git' },
        { name: 'GitHub' },
      ],
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node JS' },
        { name: 'Express' },
        { name: 'MongoDB' },
      ],
    },
  ];

  return (
    <section
      id="skills"
      style={{ backgroundColor: 'rgba(255,255,255,0.025)' }}
      className="relative min-h-screen text-white py-20 md:py-32 px-4 sm:px-6 overflow-hidden border-t border-white/5"
    >
      {/* Background Watermark */}
      <div
        style={{ ...sackersFont }}
        className="absolute top-20 left-[-5%] text-[18vw] opacity-[0.02] select-none pointer-events-none whitespace-nowrap font-black"
      >
        TECH STACK
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-16 md:mb-24 text-center" data-aos="fade-up">
          <h1
            style={{ fontSize: 'clamp(2rem, 7vw, 3rem)', ...sackersFont }}
            className="font-black mb-6 md:mb-8 tracking-tight uppercase leading-none"
          >
            Technical Expertise.
          </h1>
          <div className="h-[1px] w-20 md:w-24 bg-white/20 mx-auto" />
        </div>

        {/* Aligned skills list: category on the left, skills on the right */}
        <div className="max-w-4xl mx-auto space-y-14 md:space-y-20">
          {[
            {
              heading: 'Development',
              rows: skillCategories.map((cat) => [cat.title, cat.skills.map((skill) => skill.name).join(', ')]),
            },
            {
              heading: 'AWS & DevOps',
              rows: [
                ['AWS Cloud Services', 'S3, CloudFront'],
                ['Networking', 'VPC'],
                ['Infrastructure as Code', 'Terraform'],
                ['CI/CD and DevOps', 'CI/CD, GitHub Actions, Terraform automation using AWS CI/CD tools'],
                ['Monitoring and Security', 'CloudWatch, SSL/TLS'],
                ['Container Services', 'Amazon EKS'],
              ],
            },
          ].map((group) => (
            <div key={group.heading} data-aos="fade-up">
              <h2
                style={{ ...sackersFont }}
                className="mb-4 text-lg md:text-xl font-black uppercase tracking-widest"
              >
                {group.heading}
              </h2>
              <dl className="border-t border-white/15">
                {group.rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 sm:grid-cols-[16rem_1fr] gap-1 sm:gap-8 py-4 border-b border-white/10"
                  >
                    <dt className="font-sans text-sm md:text-base text-white/50">{label}</dt>
                    <dd className="font-sans text-sm md:text-base text-white/85 leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;