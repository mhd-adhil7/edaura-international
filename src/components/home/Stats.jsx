import Counter from '../Counter'
import Reveal from '../Reveal'
import { stats } from '../../data/site'

export default function Stats() {
  return (
    <section className="stats" aria-label="Edaura International at a glance">
      <div className="container">
        <Reveal className="stats__band band--mist">
          <div className="stats__top">
            <p className="eyebrow">At a glance</p>
            <p className="note">Figures supplied by Edaura International</p>
          </div>
          <div className="stats__grid">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <p className="stat__value">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    separator={stat.separator}
                    plain={stat.plain}
                  />
                </p>
                <p className="stat__label">{stat.label}</p>
                {stat.note ? <p className="stat__note">{stat.note}</p> : null}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
