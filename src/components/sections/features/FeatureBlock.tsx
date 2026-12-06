import ProductVisual, { type ProductVisualKind } from './ProductVisual'

type FeatureBlockProps = {
  number: string
  title: string
  description: string
  details: string[]
  visual: ProductVisualKind
  className?: string
}

function FeatureBlock({
  number,
  title,
  description,
  details,
  visual,
  className = '',
}: FeatureBlockProps) {
  return (
    <article className={`feature-block feature-block--${visual} ${className}`}>
      <div className="feature-block__copy">
        <p className="feature-block__number">
          {number} / YOUR FINANCIAL TOOLKIT
        </p>
        <h3>{title}</h3>
        <p className="feature-block__description">{description}</p>
        <ul className="feature-points">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
      <ProductVisual kind={visual} />
    </article>
  )
}

export default FeatureBlock
