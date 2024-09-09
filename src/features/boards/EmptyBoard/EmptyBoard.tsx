import { EmptyBoardContainer } from "./EmptyBoard.styles";
import { Title } from "./EmptyBoard.styles";
import { ContentWrapper } from "./EmptyBoard.styles";
import { Button } from '@components';

const EmptyBoard = () => {
    return (
        <EmptyBoardContainer>
            <ContentWrapper>
                <Title>
                    Доска пуста. Чтобы начать, создайте новую колонку
                </Title>
                <Button
                    title='Добавить новую колонку'
                    type='submit'
                    isDisabled={false}
                />
            </ContentWrapper>
        </EmptyBoardContainer>
    )
}

export default EmptyBoard