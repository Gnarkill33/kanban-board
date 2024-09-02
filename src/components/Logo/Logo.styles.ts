import styled from 'styled-components'

export const Image = styled.img<{ $marginBottom?: string }>`
  margin-bottom: ${props => props.$marginBottom};
  align-self: center;
`
