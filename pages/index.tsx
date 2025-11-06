// Main page that assembles all sections. Content is sourced from data/profileData.json.
// Also sets basic SEO tags using name/headline/about.
import Head from 'next/head';
import data from '../data/profileData.json';
import { Navbar } from '../components/Navbar';
import { Section } from '../components/Section';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { Education } from '../components/Education';
import { Skills } from '../components/Skills';
import { Projects } from '../components/Projects';
import { Contact } from '../components/Contact';

// Generate SEO-friendly title/description from JSON data.
const pageTitle = `${data.name} — ${data.headline}`;
const pageDescription = data.about.replace(/\n/g, ' ').slice(0, 300);

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {/* Global sticky navbar with theme toggle and anchor links */}
      <Navbar />
      <main>
        {/* Hero section: name, headline, location, optional photo */}
        <Section id="home">
          <Hero
            name={data.name}
            headline={data.headline}
            location={data.location}
            photoUrl={data.photoUrl}
          />
        </Section>

        {/* About section renders the multi-paragraph summary */}
        <Section id="about" title="About">
          <About about={data.about} />
        </Section>

        {/* Experience timeline/cards */}
        <Section id="experience" title="Experience">
          <Experience items={data.experience} />
        </Section>

        {/* Education grid */}
        <Section id="education" title="Education">
          <Education items={data.education} />
        </Section>

        {/* Skills as badges */}
        <Section id="skills" title="Skills">
          <Skills items={data.skills} />
        </Section>

        {/* Projects with optional external links */}
        <Section id="projects" title="Projects">
          <Projects items={data.projects} />
        </Section>

        {/* Contact buttons: LinkedIn, GitHub, Email */}
        <Section id="contact" title="Contact">
          <Contact links={data.socialLinks} />
        </Section>
      </main>
      {/* Simple footer */}
      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
        © {new Date().getFullYear()} {data.name}. All rights reserved.
      </footer>
    </>
  );
}


