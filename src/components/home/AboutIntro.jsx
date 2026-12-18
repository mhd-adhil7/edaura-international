import AnimatedHeading from '../AnimatedHeading'
import { LinkArrow } from '../Buttons'
import Img from '../Img'
import Mark from '../Mark'
import Reveal from '../Reveal'

export default function AboutIntro() {
  return (
    <section className="section about-intro" aria-labelledby="about-intro-title">
      <div className="container about-intro__grid">
        <div className="about-intro__media">
          <span className="about-intro__frame" aria-hidden="true" />
          <Reveal className="about-intro__img media" data-reveal-clip data-parallax>
            <Img
              name="about-consultation"
              alt="An education counsellor speaking with a student"
              sizes="(max-width: 900px) 88vw, 42vw"
            />
          </Reveal>
          <Reveal className="about-intro__seal" delay={0.14}>
            <span>Established 2023</span>
            <strong>India · UAE</strong>
          </Reveal>
        </div>

        <div className="about-intro__copy">
          <Reveal as="p" className="eyebrow">Who we are</Reveal>
          <AnimatedHeading
            as="h2"
            id="about-intro-title"
            className="h-lg"
            lines={[
              <>One Group.</>,
              <>
                A World of <Mark>Opportunities.</Mark>
              </>,
            ]}
          />
          <Reveal as="div" className="about-intro__body" delay={0.08}>
            <p className="body-copy">
              Established in <strong>2023</strong>, Edaura connects students and working
              professionals with education opportunities and practical support through three
              dedicated brands.
            </p>
            <p className="body-copy">
              With a presence in <strong>India and the UAE</strong>, the group brings together
              overseas education guidance, flexible academic pathways and essential student
              assistance under one considered approach.
            </p>
          </Reveal>

          <Reveal as="ul" className="about-intro__facts" delay={0.14}>
            <li>
              <strong>22+</strong>
              <span>University relationships in India</span>
            </li>
            <li>
              <strong>2,000+</strong>
              <span>Enrolments in 2025–2026</span>
            </li>
            <li>
              <strong>3</strong>
              <span>Dedicated brands, one group</span>
            </li>
          </Reveal>

          <Reveal delay={0.18}>
            <LinkArrow to="/about">Discover Edaura</LinkArrow>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
