import { BookOpen, GraduationCap, Layers3, ShieldAlert } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Mark from '../components/Mark'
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
        title={['UG, PG and BTech', <>credit <Mark>transfer.</Mark></>]}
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
            title={['UG, PG and', <><Mark>BTech.</Mark></>]}
            aside={<p className="body-copy">Academic continuation pathways</p>}
            id="credit-pathways-title"
          />

          <ol className="pathways">
            {creditPathways.map((pathway, index) => {
              const Icon = pathwayIcons[index]
              return (
                <Reveal as="li" className="pathway" key={pathway} delay={index * 0.07}>
                  <span className="pathway__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span className="pathway__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="pathway__foot">
                    <span className="pathway__label">Credit transfer</span>
                    <h3>{pathway}</h3>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          <Reveal as="div" className="legal-note page-note" delay={0.06}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{academyDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Academy"
        title={['Academic continuation', <><Mark>pathways.</Mark></>]}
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
