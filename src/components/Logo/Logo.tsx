import imgLogo from '../../assets/img/logo.svg'
import { Image } from './Logo.styles'
import { ILogoProps } from './Logo.types'

export const Logo = ({ marginBottom }: ILogoProps) => {
  return (
    <Image
      src={imgLogo}
      alt='логотип'
      width={152}
      height={25}
      $marginBottom={marginBottom}
    />
  )
}
