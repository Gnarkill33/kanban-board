import { ReactElement } from 'react'

export interface ModalProps extends React.PropsWithChildren {
  title: string
  children: ReactElement
  closeModal: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
}
