import { useEffect } from 'react'

import { useParams } from 'react-router-dom'

import { useGetBoardByIdMutation } from '@features/boards/api/boardsApiSlice'
import { Header } from '@/components'

import EmptyContent from '../EmptyBoard/EmptyContent'
import { BoardContainer } from '../BoardContainer/BoardContainer'
import Column from '../../Column/Column'
import { AddColumn } from '../../AddColumn/AddColumn'

export const Board = () => {
  const { id } = useParams()
  const [getBoard, { data: boardData, isLoading }] = useGetBoardByIdMutation()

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
      {boardData && <Header boardData={boardData} />}
      {boardData?.columns && boardData.columns.length > 0 ? (
        <>
          <BoardContainer>
            {boardData.columns.map(column => (
              <Column
                key={column.id}
                title={column.title}
                tasks={column.tasks}
              ></Column>
            ))}
            <AddColumn />
          </BoardContainer>
        </>
      ) : (
        <EmptyContent type='emptyBoard' />
      )}
    </>
  )
}
