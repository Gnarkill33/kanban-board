import { FunctionComponent } from 'react'
import { ModalProps } from './ModalWrapper.types'
import { Overlay, ModalContainer, Title } from './ModalWrapper.styles'

export const ModalWrapper: FunctionComponent<ModalProps> = props => {
  return (
    <Overlay>
      <ModalContainer>
        <Title>{props.title}</Title>
        {props.children}
      </ModalContainer>
    </Overlay>
  )
}
