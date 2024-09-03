import { TogglerContainer, Toogler, Input, SpanSlider } from './ThemeToggler.styles';

export interface ThemeTogglerProps {
  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;
}

const ThemeToggler = () => {
  return (
    <TogglerContainer>
      <Toogler>
        <Input />
        <SpanSlider />
      </Toogler>
    </TogglerContainer>
  )
}

export default ThemeToggler;