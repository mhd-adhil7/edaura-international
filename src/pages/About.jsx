import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Mark from '../components/Mark'
import ImageStrip from '../components/ImageStrip'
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
        title={['Global education.', <>Flexible <Mark>futures.</Mark></>]}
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
        variant="split"
      />

      <section className="page-section" aria-labelledby="about-story-title">
        <div className="container story">
          <div className="story__visual">
            <Reveal className="story__image media" data-parallax data-reveal-clip>
              <Img
                name="about-office"
                alt="A collaborative conversation in a bright office"
                sizes="(max-width: 1024px) 92vw, 40vw"
              />
            </Reveal>
            <Reveal className="story__caption" delay={0.08}>
              <span>The Edaura story</span>
              <p>One group with a global outlook.</p>
            </Reveal>
          </div>

          <div className="story__body">
            <Reveal as="p" className="eyebrow">01 / The Edaura story</Reveal>
            <AnimatedHeading
              as="h2"
              id="about-story-title"
              className="h-md"
              lines={['One group with', <>a global <Mark>outlook.</Mark></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {company.groupOverview}
            </Reveal>
            <Reveal as="ul" className="fact-row" delay={0.1}>
              {keyFacts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </Reveal>
            <Reveal delay={0.16}>
              <LinkArrow to="/universities">University Associations</LinkArrow>
            </Reveal>
          </div>
        </div>
      </section>

      <ImageStrip
        images={['students-lawn', 'campus-main', 'students-talking', 'travel-backpacker', 'students-graduation', 'campus-library']}
      />

      <section className="page-section" aria-labelledby="about-brands-title">
        <div className="container">
          <SectionHeading
            eyebrow="Three dedicated brands"
            title={['Our', <><Mark>brands.</Mark></>]}
            aside={<p className="body-copy">{company.brandsOverview}</p>}
            id="about-brands-title"
          />

          <div className="brand-mini-grid">
            {brandCards.map((brand, index) => (
              <Reveal key={brand.name} delay={index * 0.07}>
                <Link to={brand.to} className="brand-mini">
                  <span className="brand-mini__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="brand-mini__category">{brand.category}</span>
                  <h3>{brand.name}</h3>
                  <p>{brand.copy}</p>
                  <span className="brand-mini__cta">
                    {brand.cta}
                    <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--band" aria-labelledby="about-presence-title">
        <div className="band band--mist">
          <div className="container presence">
            <div className="presence__intro">
              <Reveal as="p" className="eyebrow">Our reach</Reveal>
              <AnimatedHeading
                as="h2"
                id="about-presence-title"
                className="h-md"
                lines={['Presence in', <>India and the <Mark>UAE.</Mark></>]}
              />
              <Reveal delay={0.14}>
                <LinkArrow to="/universities">
                  Explore University Associations
                </LinkArrow>
              </Reveal>
            </div>

            <div className="presence__panels">
              <Reveal className="presence__panel" delay={0.06}>
                <div className="presence__panel-head">
                  <strong>22+</strong>
                  <span>University relationships</span>
                </div>
                <p>{company.universityNetwork}</p>
              </Reveal>
              <Reveal className="presence__panel" delay={0.12}>
                <div className="presence__panel-head">
                  <strong>2,000+</strong>
                  <span>2025–2026</span>
                </div>
                <p>{company.reach}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura International"
        title={['Global education.', <>Flexible <Mark>futures.</Mark></>]}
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
