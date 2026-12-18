import { ShieldAlert } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Mark from '../components/Mark'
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
        title={['Education that fits', <>around work and <Mark>life.</Mark></>]}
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
        variant="band"
      />

      <section className="page-section" aria-labelledby="academy-programs-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <Reveal as="p" className="eyebrow">Our program portfolio</Reveal>
              <AnimatedHeading
                as="h2"
                id="academy-programs-title"
                className="h-lg"
                lines={['Our program', <><Mark>portfolio.</Mark></>]}
              />
            </div>
            <Reveal as="div" className="section-head__aside" delay={0.06}>
              <p className="body-copy catalogue__count">Five program types</p>
            </Reveal>
          </div>

          <ol className="catalogue">
            {academyPrograms.map((program, index) => (
              <Reveal as="li" className="catalogue__item" key={program} delay={index * 0.05}>
                <span className="catalogue__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{program}</h3>
                <span className="catalogue__rule" aria-hidden="true" />
              </Reveal>
            ))}
          </ol>

          <Reveal as="div" className="legal-note page-note" delay={0.06}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{academyDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <section className="page-section page-section--band" aria-labelledby="academy-credit-title">
        <div className="band band--ivory">
          <div className="container split">
            <div className="prose">
              <Reveal as="p" className="eyebrow">UG PG and BTech credit transfer</Reveal>
              <AnimatedHeading
                as="h2"
                id="academy-credit-title"
                className="h-md"
                lines={['Academic continuation', <><Mark>pathways.</Mark></>]}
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

            <Reveal className="split__media media split__media--wide" delay={0.08} data-parallax data-reveal-clip>
              <Img
                name="campus-building"
                alt="A modern university building on a landscaped campus"
                sizes="(max-width: 1024px) 92vw, 44vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="academy-audience-title">
        <div className="container split split--media-left">
          <div className="split__visual">
            <Reveal className="split__media media" delay={0.08} data-parallax data-reveal-clip>
              <Img
                name="student-online"
                alt="A student joining an online class from a laptop"
                sizes="(max-width: 1024px) 92vw, 42vw"
              />
            </Reveal>
          </div>
          <div className="prose">
            <Reveal as="p" className="eyebrow">Built around different learners</Reveal>
            <AnimatedHeading
              as="h2"
              id="academy-audience-title"
              className="h-md"
              lines={['Different', <><Mark>learners.</Mark></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {academyAudience}
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Academy"
        title={['Education that fits', <>around work and <Mark>life.</Mark></>]}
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
