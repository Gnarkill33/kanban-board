import styled, { css } from 'styled-components'

import { colors } from '@vars/colors'

export const Container = styled.section<{ $isCenterPosition?: boolean; $isSidebarOpened: boolean }>`
  background-color: ${colors.lightGrey};
  width: 100%;
  padding-left: ${props => props.$isSidebarOpened && '300px'};
  transition: padding-left 0.7s ease-out;
  height: calc(100vh - 96px);
  display: flex;
  overflow-x: auto;
  ${props =>
    props.$isCenterPosition &&
    css`
      align-items: center;
      justify-content: center;
    `}
`
