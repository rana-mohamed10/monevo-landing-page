import SectionIntro from '../common/SectionIntro'

const stories = [
  'Everyday money management',
  'Building a savings routine',
  'Planning from payday to payday',
]

function CustomerStories() {
  return (
    <section className="section stories-section" aria-labelledby="stories-title">
      <div className="container">
        <SectionIntro
          eyebrow="CUSTOMER STORIES · AFTER LAUNCH"
          title="Real experiences. When they’re ready."
          titleId="stories-title"
          description="Verified feedback coming after launch"
          className="stories-section__intro"
        />
        <div className="story-grid">
          {stories.map((story) => (
            <article className="story-card" key={story}>
              <h3>{story}</h3>
              <p>Reserved for a verified customer story</p>
              <span>Not yet published</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomerStories
