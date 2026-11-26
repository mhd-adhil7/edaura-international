import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CTASection from '../components/CTASection'
import { LinkArrow } from '../components/Buttons'
import { brandCards, company, keyFacts } from '../data/approved'

export default function About() {
  return (
    <>
      <SEO title="About Edaura International" description={company.overview} />
      <PageHero
        breadcrumb="About"
        eyebrow="About Edaura"
        title={['Global education.', <>Flexible <span className="serif gold">futures.</span></>]}
        lead={company.overview}
        aside="One group with a global outlook"
        meta={[
          { label: 'Established', value: company.established },
          { label: 'Presence', value: company.presenceShort },
          { label: 'Brands', value: 'Three' },
        ]}
        image="about-consultation"
        imageAlt="Two people in conversation at a table"
        imageTag={company.presenceShort}
        variant="portrait"
      />

      <section className="page-section" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <div className="about-story__visual">
            <Reveal className="about-story__image" data-parallax data-reveal-clip>
              <Img
                name="about-office"
                alt="A collaborative conversation in a bright office"
                sizes="(max-width: 1024px) 92vw, 38vw"
              />
            </Reveal>
            <Reveal className="about-story__caption" delay={0.06}>
              <span>The Edaura story</span>
              <p>One group with a global outlook.</p>
            </Reveal>
            <Reveal as="ul" className="about-story__snapshot" delay={0.1}>
              {keyFacts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </Reveal>
          </div>

          <div className="about-story__body">
            <Reveal as="p" className="eyebrow">01 / The Edaura story</Reveal>
            <AnimatedHeading
              as="h2"
              id="about-story-title"
              className="h-md"
              lines={['One group with', <>a global <span className="serif gold">outlook.</span></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {company.groupOverview}
            </Reveal>

            <Reveal delay={0.18}>
              <LinkArrow to="/universities">University Associations</LinkArrow>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-section page-section--surface" aria-labelledby="about-brands-title">
        <div className="container">
          <SectionHeading
            eyebrow="Three dedicated brands"
            title={['Our', <>brands<span className="serif gold">.</span></>]}
            aside={<p className="body-copy">{company.brandsOverview}</p>}
            id="about-brands-title"
          />

          <div className="about-brands__grid">
            {brandCards.map((brand, index) => (
              <Reveal key={brand.name} delay={index * 0.06}>
                <Link to={brand.to} className="brand-mini">
                  <span className="brand-mini__category">{brand.category}</span>
                  <h3>{brand.name}</h3>
                  <p>{brand.copy}</p>
                  <span className="brand-mini__cta">
                    {brand.cta}
                    <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--navy" aria-labelledby="about-presence-title">
        <div className="container about-presence__grid">
          <div className="prose-block">
            <Reveal as="p" className="eyebrow">Our reach</Reveal>
            <AnimatedHeading
              as="h2"
              id="about-presence-title"
              className="h-md"
              lines={['Presence in', <>India and the <span className="serif gold">UAE.</span></>]}
            />
            <Reveal delay={0.14}>
              <LinkArrow to="/universities" light>
                Explore University Associations
              </LinkArrow>
            </Reveal>
          </div>

          <Reveal as="div" className="about-presence__cards" delay={0.08}>
            <div className="about-presence__panel">
              <div className="about-presence__panel-head">
                <strong>22+</strong>
                <span>University relationships</span>
              </div>
              <p>{company.universityNetwork}</p>
            </div>
            <div className="about-presence__panel">
              <div className="about-presence__panel-head">
                <strong>2,000+</strong>
                <span>2025–2026</span>
              </div>
              <p>{company.reach}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura International"
        title={['Global education.', <>Flexible <span className="serif gold">futures.</span></>]}
        description={company.overview}
        image="about-library"
        imageAlt="A quiet library reading room"
        primaryLabel="Contact Edaura"
        secondaryLabel="University Associations"
        secondaryTo="/universities"
      />
    </>
  )
}
