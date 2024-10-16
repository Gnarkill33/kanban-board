import { Modal, Button } from './DeleteTaskModal.styles'

interface DeleteTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onDelete: () => void
}

const DeleteTaskModal: React.FC<DeleteTaskModalProps> = ({ isOpen, onClose, onDelete }) => {
  if (!isOpen) return null

  return (
    <Modal>
      <div>
        <h2>Вы уверены, что хотите удалить задачу?</h2>
        <Button onClick={onDelete}>Удалить</Button>
        <Button onClick={onClose}>Отмена</Button>
      </div>
    </Modal>
  )
}
export default DeleteTaskModal
