import imgLogo from '../../assets/img/logo.svg'

export const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <img
      className={className}
      src={imgLogo}
      alt='логотип'
      width={152}
      height={25}
    />
  )
}
