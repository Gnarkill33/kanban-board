import imgLogo from '../../assets/img/logo.svg'
import { Image } from './Logo.styles'

export const Logo = () => {
  return (
    <Image
      src={imgLogo}
      alt='логотип'
      width={152}
      height={25}
    />
  )
}
