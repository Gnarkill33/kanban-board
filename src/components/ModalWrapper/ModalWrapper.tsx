import { FunctionComponent, ReactElement } from 'react'

import { Overlay, Container, Title } from './ModalWrapper.styles'

interface ModalWrapperProps extends React.PropsWithChildren {
  title: string
  children: ReactElement
  titleColor?: string
  closeModal?: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
}

export const ModalWrapper: FunctionComponent<ModalWrapperProps> = ({ closeModal, title, titleColor, children }) => {
  return (
    <Overlay onClick={closeModal}>
      <Container>
        <Title color={titleColor}>{title}</Title>
        {children}
      </Container>
    </Overlay>
  )
}
