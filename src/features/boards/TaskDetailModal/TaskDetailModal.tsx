import { ModalWrapper } from '@/components/ModalWrapper/ModalWrapper'

import { Title } from './TaskDetailModal.styles'

interface ITaskProps {
  title: string
}

export const TaskDetailModal = ({ title }: ITaskProps) => {
  return (
    <ModalWrapper title='{title}'>
      <Title>{title}</Title>
    </ModalWrapper>
  )
}
