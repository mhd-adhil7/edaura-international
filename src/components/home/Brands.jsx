import { Link } from 'react-router-dom'
import AnimatedHeading from '../AnimatedHeading'
import Img from '../Img'
import Reveal from '../Reveal'
import { LinkArrow } from '../Buttons'
import { brands } from '../../data/site'

export default function Brands() {
  return (
    <section className="section section--surface brands" aria-labelledby="brands-title">
      <div className="container">
        <div className="brands__head">
          <div className="brands__head-copy">
            <Reveal as="p" className="eyebrow">The Edaura ecosystem</Reveal>
            <AnimatedHeading
              as="h2"
              id="brands-title"
              className="h-lg"
              lines={[
                <>One Group.</>,
                <>
                  Three Ways <span className="serif gold">Forward.</span>
                </>,
              ]}
            />
          </div>
          <Reveal as="p" className="brands__head-aside body-copy" delay={0.08}>
            Three dedicated brands, one connected approach. Each exists to remove a different
            barrier between where you are and where you want to go.
          </Reveal>
        </div>

        <div className="brands__grid">
          {brands.map((brand, index) => (
            <Reveal className="brand-card" key={brand.name} delay={index * 0.06}>
              <Link
                to={brand.to}
                className="brand-card__media"
                aria-label={`${brand.name} — ${brand.cta}`}
              >
                <Img
                  name={brand.image}
                  alt={`${brand.name} — ${brand.category}`}
                  sizes="(max-width: 900px) 90vw, 30vw"
                />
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
