import Select from 'react-select'

import { SelectLabel, SelectWrapper } from './Select.styles'

const options = [
  { value: 'бэклог', label: 'Бэклог' },
  { value: 'в работе', label: 'В работе' },
  { value: 'готово', label: 'Готово' },
]

export const SelectComponent = ({ title }: { title: string }) => {
  return (
    <SelectWrapper>
      <SelectLabel>{title}</SelectLabel>
      <Select
        classNamePrefix='custom-select'
        defaultValue={options[0]}
        options={options}
      />
    </SelectWrapper>
  )
}
