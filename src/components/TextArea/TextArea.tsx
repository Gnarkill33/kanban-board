import { TextAreaContainer, TextAreaLabel, TextAreaWrapper } from './TextArea.styles'
interface ITextAreaProps {
  title: string
  placeholder: string
}

export const TextArea = ({ title, placeholder }: ITextAreaProps) => {
  return (
    <TextAreaLabel>
      {title}
      <TextAreaWrapper>
        <TextAreaContainer placeholder={placeholder} />
      </TextAreaWrapper>
    </TextAreaLabel>
  )
}
