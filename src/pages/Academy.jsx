import { ShieldAlert } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CTASection from '../components/CTASection'
import { Button } from '../components/Buttons'
import {
  academyAudience,
  academyDisclaimer,
  academyIntro,
  academyPrograms,
  creditTransferDescription,
} from '../data/approved'

export default function Academy() {
  return (
    <>
      <SEO title="Edaura Academy" description={academyIntro} />
      <PageHero
        breadcrumb="Edaura Academy"
        eyebrow="Edaura Academy"
        title={['Education that fits', <>around work and <span className="serif gold">life.</span></>]}
        lead={academyIntro}
        aside="Flexible online learning"
        meta={[
          { label: 'Format', value: 'Flexible online learning' },
          { label: 'Program portfolio', value: 'Five program types' },
          { label: 'Focus', value: 'Working professionals and students' },
        ]}
        image="academy-professional"
        imageAlt="Professionals studying together with laptops and notes"
        imageTag="Flexible learning"
        variant="catalogue"
      />

      <section className="page-section" aria-labelledby="academy-programs-title">
        <div className="container">
          <div className="academy-catalogue__head">
            <div>
              <Reveal as="p" className="eyebrow">Our program portfolio</Reveal>
              <AnimatedHeading
                as="h2"
                id="academy-programs-title"
                className="h-lg"
                lines={['Our program', <>portfolio<span className="serif gold">.</span></>]}
              />
            </div>
            <Reveal as="p" className="body-copy" delay={0.06}>
              Five program types
            </Reveal>
          </div>

          <div className="academy-catalogue__grid">
            {academyPrograms.map((program, index) => (
              <Reveal as="article" className="academy-program-card" key={program} delay={index * 0.04}>
                <span className="academy-program-card__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{program}</h3>
              </Reveal>
            ))}
          </div>

          <Reveal as="div" className="legal-note" delay={0.06} style={{ marginTop: '22px' }}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{academyDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <section className="page-section page-section--surface" aria-labelledby="academy-credit-title">
        <div className="container split split--media">
          <div className="prose-block">
            <Reveal as="p" className="eyebrow">UG PG and BTech credit transfer</Reveal>
            <AnimatedHeading
              as="h2"
              id="academy-credit-title"
              className="h-md"
              lines={['Academic continuation', <>pathways<span className="serif gold">.</span></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {creditTransferDescription}
            </Reveal>
            <Reveal delay={0.1}>
              <Button to="/credit-transfer" variant="ghost">
                Explore Credit Transfer
              </Button>
            </Reveal>
          </div>

          <Reveal className="credit-intro__media" delay={0.08} data-parallax data-reveal-clip>
            <Img
              name="campus-building"
              alt="A modern university building on a landscaped campus"
              sizes="(max-width: 1024px) 92vw, 42vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="page-section" aria-labelledby="academy-audience-title">
        <div className="container academy-audience__grid">
          <div className="prose-block">
            <Reveal as="p" className="eyebrow">Built around different learners</Reveal>
            <AnimatedHeading
              as="h2"
              id="academy-audience-title"
              className="h-md"
              lines={['Different', <>learners<span className="serif gold">.</span></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {academyAudience}
            </Reveal>
          </div>

          <Reveal className="academy-audience__media" delay={0.08} data-parallax data-reveal-clip>
            <Img
              name="student-online"
              alt="A student joining an online class from a laptop"
              sizes="(max-width: 1024px) 92vw, 38vw"
            />
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Academy"
        title={['Education that fits', <>around work and <span className="serif gold">life.</span></>]}
        description={academyIntro}
        image="students-classroom"
        imageAlt="Students attending a lecture in a modern classroom"
        primaryLabel="Contact Edaura"
        secondaryLabel="View Credit Transfer"
        secondaryTo="/credit-transfer"
      />
    </>
  )
}
