import { FunctionComponent, ReactElement } from 'react'

import { Overlay, Container, Title } from './ModalWrapper.styles'

interface ModalWrapperProps extends React.PropsWithChildren {
  title: string
  children: ReactElement
  closeModal?: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
}

export const ModalWrapper: FunctionComponent<ModalWrapperProps> = ({ closeModal, title, children }) => {
  return (
    <Overlay onClick={closeModal}>
      <Container>
        <Title>{title}</Title>
        {children}
      </Container>
    </Overlay>
  )
}
