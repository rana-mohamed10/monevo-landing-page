import appleIcon from '../../assets/figma/cta-apple.svg'
import playIcon from '../../assets/figma/cta-play.svg'

type StoreBadgesProps = {
  id?: string
}

function StoreBadges({ id }: StoreBadgesProps) {
  return (
    <div className="store-badges" id={id} aria-label="App download platforms">
      <div className="store-badge" role="img" aria-label="Download on the App Store">
        <img src={appleIcon} alt="" width="23" height="25" />
        <span className="store-badge__copy">
          <span>Download on the</span>
          <strong>App Store</strong>
        </span>
      </div>
      <div className="store-badge" role="img" aria-label="Get it on Google Play">
        <img src={playIcon} alt="" width="23" height="25" />
        <span className="store-badge__copy">
          <span>GET IT ON</span>
          <strong>Google Play</strong>
        </span>
      </div>
    </div>
  )
}

export default StoreBadges
