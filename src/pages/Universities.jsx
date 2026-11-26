import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { company } from '../data/approved'

const networkPillars = [
  {
    meta: '2023',
    title: 'Established',
    copy: company.overview,
  },
  {
    meta: 'India and the UAE',
    title: 'One group',
    copy: company.groupOverview,
  },
]

export default function Universities() {
  return (
    <>
      <SEO title="University Associations" description={company.universityNetwork} />
      <PageHero
        breadcrumb="University Associations"
        eyebrow="Our university network"
        title={['22+ university', <>relationships in <span className="serif gold">India.</span></>]}
        lead={company.universityNetwork}
        aside="2,000+ enrolments in 2025–2026"
        meta={[
          { label: 'Network', value: '22+ in India' },
          { label: 'Enrolments', value: '2,000+ (2025–2026)' },
          { label: 'Presence', value: company.presenceShort },
        ]}
        image="campus-main"
        imageAlt="A university campus building with a green lawn"
        imageTag="India network"
        variant="register"
      />

      <section className="page-section" aria-labelledby="partners-title">
        <div className="container">
          <div className="uni-network__head">
            <div>
              <Reveal as="p" className="eyebrow">Our university network</Reveal>
              <AnimatedHeading
                as="h2"
                id="partners-title"
                className="h-lg"
                lines={['22+ university', <>relationships<span className="serif gold">.</span></>]}
              />
            </div>
            <Reveal as="p" className="body-copy" delay={0.06}>
              {company.reach}
            </Reveal>
          </div>

          <div className="uni-network__grid">
            <Reveal className="uni-network__summary" delay={0.04}>
              <strong>
                22<span>+</span>
              </strong>
              <h3>University relationships in India</h3>
              <p>{company.universityNetwork}</p>
            </Reveal>

            <div className="uni-pillars">
              {networkPillars.map((pillar, index) => (
                <Reveal as="article" className="uni-pillar" key={pillar.title} delay={index * 0.05}>
                  <span className="uni-pillar__meta">{pillar.meta}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="University Associations"
        title={['Our university', <>network<span className="serif gold">.</span></>]}
        description={company.tagline}
        image="campus-building"
        imageAlt="A modern university building on a landscaped campus"
        primaryLabel="Contact Edaura"
        secondaryLabel="Explore Academy"
        secondaryTo="/academy"
      />
    </>
  )
}
