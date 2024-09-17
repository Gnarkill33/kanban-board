import styled from 'styled-components'

export const Wrapper = styled.div`
  width: 100%;
  height: 97px;
  display: flex;
  align-items: center;
  padding: 0;
`
export const TitleButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-left: 24px;
;`

export const Title = styled.h1`
  height: 30px;
  margin-top: 29px;
  margin-left: 24px;
  font-weight: 400;
  font-size: 24px;
  line-height: 30px;
  letter-spacing: 0px;
  text-align: left;
`

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
`
export const StyledButton = styled.button`
  width: 156px;
  height: 47px;
  border-radius: 24px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 14px 16px;

  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 400;
  font-size: 15px;
  line-height: 19px;
  letter-spacing: 0px;
  text-align: left;

  &:hover {
    background-color: #0056b3;
  }
`

export const SvgImage = styled.img`
  width: 4.62px;
  height: 20px;
`

export default Headers;
