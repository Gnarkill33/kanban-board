import { fetcher } from "../utils/fetch";
import { paramsSerializer } from "../utils/query";
import { IGetBoardsResponse } from "./boards.types";

export function getBoards() {
  // const params = paramsSerializer({
  //   letter,
  //   limit: 9999,
  // });

  return fetcher<IGetBoardsResponse>(`/boards/get`);
}