import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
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
        title={['Genuine student', <>stories<span className="serif gold">.</span></>]}
        lead={storyPending}
        aside="No student stories have been published yet."
        meta={[
          { label: 'Status', value: 'To be published' },
          { label: 'Publication', value: 'With approval' },
          { label: 'Content', value: 'Genuine student stories' },
        ]}
        variant="minimal"
      />

      <section className="page-section" aria-labelledby="stories-title">
        <div className="container">
          <Reveal className="stories-pending__panel">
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
          </Reveal>
        </div>
      </section>
    </>
  )
}
