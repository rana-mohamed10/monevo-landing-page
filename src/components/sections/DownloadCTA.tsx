import illustration from '../../assets/figma/cta-illustration.png'
import SectionIntro from '../common/SectionIntro'
import StoreBadges from '../common/StoreBadges'

function DownloadCTA() {
  return (
    <section className="download-section" id="download">
      <div className="container download-section__inner">
        <div className="download-section__copy">
          <SectionIntro
            eyebrow="YOUR NEXT CHAPTER STARTS HERE"
            title="Your Money Deserves a Better Plan."
            description="Start managing your salary smarter, understand your spending, and take the next step toward your financial goals."
          />
          <a className="button button--lime" href="#app-store-options">
            Download the App
          </a>
          <StoreBadges id="app-store-options" />
        </div>
        <img
          className="download-section__illustration"
          src={illustration}
          alt=""
          width="480"
          height="328"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default DownloadCTA
