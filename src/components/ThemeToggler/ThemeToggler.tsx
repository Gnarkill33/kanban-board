import { TogglerContainer, TogglerLabel, Input, Toggler } from './ThemeToggler.styles';

export interface ThemeTogglerProps {
  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;
}

const ThemeToggler = ({ margins }: { margins: ThemeTogglerProps}) => {
  return (
    <TogglerContainer
      $marginTop={margins.marginTop || '0px'}
      $marginRight={margins.marginRight || '0px'}
      $marginBottom={margins.marginBottom || '0px'}
      $marginLeft={margins.marginLeft || '0px'}
    >
      <TogglerLabel>
        <Input />
        <Toggler />
      </TogglerLabel>
    </TogglerContainer>
  )
}

export default ThemeToggler;