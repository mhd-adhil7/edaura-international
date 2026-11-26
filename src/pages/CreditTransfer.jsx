import { BookOpen, GraduationCap, Layers3, ShieldAlert } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { academyDisclaimer, creditPathways, creditTransferDescription } from '../data/approved'

const pathwayIcons = [GraduationCap, Layers3, BookOpen]

export default function CreditTransfer() {
  return (
    <>
      <SEO title="Credit Transfer" description={creditTransferDescription} />
      <PageHero
        breadcrumb="Credit Transfer"
        eyebrow="Edaura Academy"
        title={['UG, PG and BTech', <>credit <span className="serif gold">transfer.</span></>]}
        lead={creditTransferDescription}
        aside="Academic continuation pathways"
        meta={[
          { label: 'Pathways', value: 'UG · PG · BTech' },
          { label: 'Credit acceptance', value: 'Receiving university' },
          { label: 'Program', value: 'Edaura Academy' },
        ]}
        image="campus-building"
        imageAlt="A modern university building on a landscaped campus"
        imageTag="Credit transfer"
        variant="ledger"
      />

      <section className="page-section" aria-labelledby="credit-pathways-title">
        <div className="container">
          <SectionHeading
            eyebrow="Pathways"
            title={['UG, PG and', <>BTech<span className="serif gold">.</span></>]}
            aside={<p className="body-copy">Academic continuation pathways</p>}
            id="credit-pathways-title"
          />

          <div className="credit-pathways">
            {creditPathways.map((pathway, index) => {
              const Icon = pathwayIcons[index]
              return (
                <Reveal className="credit-pathway" key={pathway} delay={index * 0.05}>
                  <div className="credit-pathway__top">
                    <Icon size={19} strokeWidth={1.4} aria-hidden="true" />
                    <span>Credit transfer</span>
                  </div>
                  <h3>{pathway}</h3>
                </Reveal>
              )
            })}
          </div>

          <Reveal as="div" className="legal-note" delay={0.06} style={{ marginTop: '22px' }}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{academyDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Academy"
        title={['Academic continuation', <>pathways<span className="serif gold">.</span></>]}
        description={creditTransferDescription}
        image="campus-hall"
        imageAlt="A tiered university lecture theatre"
        primaryLabel="Contact Edaura"
        secondaryLabel="Explore Academy"
        secondaryTo="/academy"
      />
    </>
  )
}
