import styled from "styled-components";
import { colors } from "../../../vars/colors";
import { ButtonContainer } from "../../../components/Button/Button.styles";

export const EmptyBoardContainer = styled.section`
    background-color: ${colors.lightGrey};
    width: 100%;
    height: 100vh;
    position: relative;
    `;

export const ButtonWrapper = styled.div`
    position: absolute;
    width: 473px;
    height: 103px;
    top: 461px;
    left: 622.5px;
    right: 344.5px;
    bottom: 460px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`;

export const Title = styled.h1`
    color: ${colors.mediumGrey};
    width: 454px;
    font-weight: 400;
    font-size: 18px;
    text-align: center;
    margin: 0 9.5px;
    height: 23px;   
`;

export const EmptyBoardButton = styled(ButtonContainer)`
    width: 245px;
    height: 47px;
    padding-left: 30.5px;
    padding-right: 30.5px;
    align-self: flex-end;
`;
