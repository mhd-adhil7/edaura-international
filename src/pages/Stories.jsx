import { Quote } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Mark from '../components/Mark'
import { LinkArrow } from '../components/Buttons'
import { storyPending } from '../data/approved'
import { useContactModal } from '../context/ContactModalContext'

export default function Stories() {
  const { openContactModal } = useContactModal()

  return (
    <>
      <SEO title="Student Stories" description={storyPending} />
      <PageHero
        breadcrumb="Student Stories"
        eyebrow="Student stories"
        title={['Genuine student', <><Mark>stories.</Mark></>]}
        lead={storyPending}
        aside="No student stories have been published yet."
        meta={[
          { label: 'Status', value: 'To be published' },
          { label: 'Publication', value: 'With approval' },
          { label: 'Content', value: 'Genuine student stories' },
        ]}
        variant="minimal"
      />

      <section className="page-section page-section--tight" aria-labelledby="stories-title">
        <div className="container">
          <Reveal className="pending">
            <span className="pending__mark" aria-hidden="true">
              <Quote size={26} strokeWidth={1.4} />
            </span>
            <div className="pending__copy">
              <p className="eyebrow">Student stories</p>
              <h2 className="h-md" id="stories-title">
                Genuine student stories
              </h2>
              <p className="body-copy">
                {storyPending} No fictional testimonials, names or portraits have been published.
              </p>
              <LinkArrow
                onClick={(event) =>
                  openContactModal({ subject: 'General Enquiry', triggerEl: event.currentTarget })
                }
              >
                Contact Edaura
              </LinkArrow>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
