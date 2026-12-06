import logo from '../../assets/figma/footer-logo.png'
import sparkle from '../../assets/figma/footer-sparkle.svg'

type BrandProps = {
  inverse?: boolean
}

function Brand({ inverse = false }: BrandProps) {
  return (
    <a className={`brand${inverse ? ' brand--inverse' : ''}`} href="#top" aria-label="Monevo home">
      <span className="brand__mark">
        <img src={logo} alt="" width="35" height="35" />
        <img className="brand__sparkle" src={sparkle} alt="" width="7" height="7" />
      </span>
      <span className="brand__name">Monevo</span>
    </a>
  )
}

export default Brand
