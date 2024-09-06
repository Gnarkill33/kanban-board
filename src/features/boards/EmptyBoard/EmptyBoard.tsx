import { EmptyBoardButton, EmptyBoardContainer } from "./EmptyBoard.styles";
import { Title } from "./EmptyBoard.styles";
import { ButtonWrapper } from "./EmptyBoard.styles";

const EmptyBoard = () => {
    return (
        <EmptyBoardContainer>
            <ButtonWrapper>
                <Title>
                    Доска пуста. Чтобы начать, создайте новую колонку
                </Title>
                <EmptyBoardButton>
                    Добавить новую колонку
                </EmptyBoardButton>
            </ButtonWrapper>
        </EmptyBoardContainer>
    )
}

export default EmptyBoard

