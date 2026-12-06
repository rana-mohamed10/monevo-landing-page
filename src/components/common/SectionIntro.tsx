type SectionIntroProps = {
  eyebrow: string
  title: string
  titleId?: string
  description?: string
  className?: string
}

function SectionIntro({
  eyebrow,
  title,
  titleId,
  description,
  className = '',
}: SectionIntroProps) {
  return (
    <div className={`section-intro ${className}`}>
      <p className="eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={titleId}>{title}</h2>
      {description && <p className="section-intro__description">{description}</p>}
    </div>
  )
}

export default SectionIntro
