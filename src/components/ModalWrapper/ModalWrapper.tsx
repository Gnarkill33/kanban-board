import { FunctionComponent } from 'react'
import { ModalProps } from './ModalWrapper.types'
import { Overlay, Container, Title } from './ModalWrapper.styles'

export const ModalWrapper: FunctionComponent<ModalProps> = ({ closeModal, title, children }) => {
  return (
    <Overlay onClick={closeModal}>
      <Container>
        <Title>{title}</Title>
        {children}
      </Container>
    </Overlay>
  )
}
