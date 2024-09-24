import { useEffect, useState } from 'react'

import { Outlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import { Sidebar } from '@/widgets/sidebar/ui'
import EmptyContent from '@/features/boards/components/EmptyBoard/EmptyContent'
import { EditBoardModal } from '@/features/boards/components/EditBoardModal/EditBoardModal'
import Column from '@/features/boards/Column/Column'

import { Button, Container, ContainerMotion } from './BoardPage.styles'

export const BoardPage = () => {
  const [isVisibleSidebar, setIsVisibleSidebar] = useState(false)

  useEffect(() => {
    const isSidebarOpened = localStorage.getItem('isSidebarOpened')
    if (isSidebarOpened) {
      setIsVisibleSidebar(JSON.parse(isSidebarOpened))
    }
  }, [])

  const toggleVisibleSidebar = () => {
    setIsVisibleSidebar(!isVisibleSidebar)
    localStorage.setItem('isSidebarOpened', JSON.stringify(!isVisibleSidebar))
  }

  return (
    <Container className='main'>
      <AnimatePresence>
        {isVisibleSidebar && (
          <ContainerMotion
            initial={{ x: -300, opacity: 0, height: '100vh' }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Sidebar toggleVisibleSidebar={toggleVisibleSidebar} />
          </ContainerMotion>
        )}
      </AnimatePresence>
      {!isVisibleSidebar && (
        <AnimatePresence>
          <Button
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -54, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={toggleVisibleSidebar}
          ></Button>
        </AnimatePresence>
      )}
      <EmptyContent type='emptyProject' />
      <Column title='БЭКЛОГ' />
      <Outlet />
    </Container>
  )
}
