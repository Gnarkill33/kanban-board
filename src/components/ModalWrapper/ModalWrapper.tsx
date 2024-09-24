import { FunctionComponent } from 'react'

import { ModalProps } from './ModalWrapper.types'
import { Overlay, Container, Title } from './ModalWrapper.styles'

export const ModalWrapper: FunctionComponent<ModalProps> = props => {
  return (
    <Overlay>
      <Container>
        <Title>{props.title}</Title>
        {props.children}
      </Container>
    </Overlay>
  )
}
