import { useParams } from 'react-router-dom'

import { useGetBoardByIdQuery } from '@features/boards/api/boardsApiSlice'
import { Header } from '@/components'

import EmptyContent from '../EmptyBoard/EmptyContent'
import { BoardContainer } from '../BoardContainer/BoardContainer'
import Column from '../../Column/Column'
import { AddColumn } from '../../AddColumn/AddColumn'

export const Board = () => {
  const { id } = useParams()
  const { data: boardData, isLoading } = useGetBoardByIdQuery(id ?? '')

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
                boardData={boardData}
              />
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
