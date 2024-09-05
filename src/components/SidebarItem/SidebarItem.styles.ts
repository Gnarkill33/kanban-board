import styled from 'styled-components';
import { colors } from '../../vars/colors';
import { Link } from 'react-router-dom';

export const SidebarItemContainer = styled.li`
  color: ${colors.mediumGrey};

  &:last-child {
    color: ${colors.mainPurple};
  }

  &:last-child path {
    fill: ${colors.mainPurple};
  }
`;

export const SidebarLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 276px;
  padding-left: 32px;
  padding-top: 14px;
  padding-bottom: 14px;
  color: inherit;

    &:hover {
      color: ${colors.white};
      border-radius: 0px 100px 100px 0px;
      background-color: ${colors.mainPurple};
      cursor: pointer;
    }

    &:hover path {
    fill: ${colors.white};
    }
`;