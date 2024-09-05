import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { colors } from '../../vars/colors';
import eyeHideIcon from '../../assets/img/eye-hide-icon.svg';

export const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  height: 100%;
  width: 300px;
  background-color: ${colors.white};
  border-right: 1px solid ${colors.light};
`;

export const LogoLink = styled(Link)`
  display: block;
  margin-top: 32px;
  margin-left: 34px;
  margin-bottom: 55px;

  &:hover {
    cursor: pointer;
  }
`;

export const QuantityBoards = styled.p`
  margin-left: 32px;
  margin-bottom: 19px;
  text-transform: uppercase;
  color: ${colors.mediumGrey};
`;

export const HideSidebarButton = styled.button.attrs(() => ({type: 'button'}))`
  width: 138px;
  height: 36px;
  padding: 8px;
  margin-left: 31px;
  margin-bottom: 47px;
  background-color: transparent;
  background-image: url('${eyeHideIcon}');
  background-repeat: no-repeat;
  border: none;
  cursor: pointer;
`;