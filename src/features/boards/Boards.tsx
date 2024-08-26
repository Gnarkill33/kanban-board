import { useGetBoardsQuery } from './boardsApiSlice'

export const Boards = () => {

  const { data, isError, isLoading, isSuccess } = useGetBoardsQuery()

  if (isError) {
    return (
      <div>
        <h1>There was an error!!!</h1>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div>
        Доска
      </div>
    )
  }

  return null
}
