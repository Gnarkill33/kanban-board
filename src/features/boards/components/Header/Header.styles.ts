import styled from 'styled-components'

export const Wrapper = styled.div`
  width: 100%;
  height: 96px;
  display: flex;
`

export const TitleButtonContainer = styled.div`
  width: calc(100% - 300px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32px 0 24px;
  font-size: 24px;
`

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
  cursor: pointer;
`

export default Headers
