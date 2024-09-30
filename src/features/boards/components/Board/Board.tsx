import { useEffect } from 'react'

import { useParams } from 'react-router-dom'

import { useGetBoardByIdMutation } from '@features/boards/api/boardsApiSlice'
import { Header } from '@/components'

import EmptyContent from '../EmptyBoard/EmptyContent'
import { BoardContainer } from '../BoardContainer/BoardContainer'
import Column from '../../Column/Column'

export const Board = () => {
  const { id } = useParams()
  const [getBoard, { data: dataBoard, isLoading }] = useGetBoardByIdMutation()

  useEffect(() => {
    id && getBoard(id)
  }, [getBoard, id])

  if (isLoading) {
    return (
      <div>
        <h1 style={{ textAlign: 'center' }}>Loading...</h1>
      </div>
    )
  }

  return (
    <>
      <Header />
      {dataBoard?.columns && dataBoard.columns.length > 0 ? (
        <>
          <BoardContainer>
            {dataBoard.columns.map(column => (
              <Column
                key={column.id}
                title={column.title}
                tasks={column.tasks}
              ></Column>
            ))}
          </BoardContainer>
        </>
      ) : (
        <EmptyContent type='emptyBoard' />
      )}
    </>
  )
}
