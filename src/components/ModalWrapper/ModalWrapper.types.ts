import { ReactElement } from 'react'

export interface ModalProps extends React.PropsWithChildren {
  title: string
  children: ReactElement
}
