import { useState } from 'react'

import { CheckboxInput, Label } from './Checkbox.styles'

export const Checkbox = ({ isChecked, title }: { isChecked: boolean; title: string }) => {
  const [checked, setChecked] = useState(isChecked)

  return (
    <Label checked={checked}>
      <CheckboxInput
        checked={checked}
        onChange={() => setChecked(!checked)}
      />
      {title}
    </Label>
  )
}
