import styled from 'styled-components'

export const Image = styled.img<{ $marginBottom?: string }>`
  margin-bottom: ${({ $marginBottom }) => $marginBottom};
  align-self: center;
`
