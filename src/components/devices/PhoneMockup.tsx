import type { ReactNode } from 'react'

export type PhoneVariant = 'dashboard' | 'allocation' | 'transactions' | 'analytics' | 'savings'

type PhoneMockupProps = {
  variant: PhoneVariant
  size?: 'hero' | 'large' | 'preview'
} & (
  | { screenImage: string; children?: never }
  | { screenImage?: never; children: ReactNode }
)

function PhoneMockup({ variant, size = 'large', screenImage, children }: PhoneMockupProps) {
  return (
    <div
      className={`phone-frame phone-frame--${size} phone-frame--${variant}`}
      aria-hidden="true"
    >
      <div className={`phone-screen${screenImage ? ' phone-screen--figma' : ''}`}>
        {screenImage ? (
          <img className="phone-screen__image" src={screenImage} alt="" draggable="false" />
        ) : (
          children
        )}
      </div>
    </div>
  )
}

export default PhoneMockup
