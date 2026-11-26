import { Building2, Calendar, Users } from 'lucide-react'
import Counter from '../Counter'
import Reveal from '../Reveal'
import { stats } from '../../data/site'

const statIcons = [Calendar, Building2, Users]

export default function Stats() {
  return (
    <section className="stats" aria-label="Edaura International at a glance">
      <div className="container">
        <div className="stats__top">
          <p className="eyebrow">At a glance</p>
          <p className="note">Figures supplied by Edaura International</p>
        </div>
        <div className="stats__grid">
          {stats.map((stat, index) => {
            const Icon = statIcons[index] || Building2
            return (
              <Reveal className="stat" key={stat.label} delay={index * 0.06}>
                <div className="stat__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <div className="stat__content">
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
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
