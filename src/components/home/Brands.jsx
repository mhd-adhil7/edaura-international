import { Link } from 'react-router-dom'
import AnimatedHeading from '../AnimatedHeading'
import Img from '../Img'
import Mark from '../Mark'
import Reveal from '../Reveal'
import { LinkArrow } from '../Buttons'
import { brands } from '../../data/site'

export default function Brands() {
  return (
    <section className="section brands" aria-labelledby="brands-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <Reveal as="p" className="eyebrow">The Edaura ecosystem</Reveal>
            <AnimatedHeading
              as="h2"
              id="brands-title"
              className="h-lg"
              lines={[
                <>One Group.</>,
                <>
                  Three Ways <Mark>Forward.</Mark>
                </>,
              ]}
            />
          </div>
          <Reveal as="div" className="section-head__aside" delay={0.08}>
            <p className="body-copy">
              Three dedicated brands, one connected approach. Each exists to remove a different
              barrier between where you are and where you want to go.
            </p>
          </Reveal>
        </div>

        <div className="brands__grid">
          {brands.map((brand, index) => (
            <Reveal as="article" className="brand-card" key={brand.name} delay={index * 0.08}>
              <Link
                to={brand.to}
                className="brand-card__media media"
                aria-label={`${brand.name} — ${brand.cta}`}
              >
                <Img
                  name={brand.image}
                  alt={`${brand.name} — ${brand.category}`}
                  sizes="(max-width: 900px) 90vw, 30vw"
                />
                <span className="brand-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Link>
              <div className="brand-card__body">
                <p className="brand-card__category">{brand.category}</p>
                <h3>{brand.name}</h3>
                <p className="brand-card__copy">{brand.copy}</p>
                <LinkArrow to={brand.to}>{brand.cta}</LinkArrow>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="brands__foot" delay={0.08}>
          <span>One group. A world of opportunities.</span>
          <span>India · UAE</span>
        </Reveal>
      </div>
    </section>
  )
}
