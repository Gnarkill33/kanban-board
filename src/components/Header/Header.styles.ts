import styled from 'styled-components'

export const Wrapper = styled.div`
  width: calc(100% - 300px);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0;
`
export const SiteTitle = styled.h1`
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
  position: absolute;
  top: 20.5px;
  left: 1219px;
  margin-right: 710px;
  margin-top: 22px;
  margin-left: 24px;
  border-radius: 24px;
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
export default Headers
