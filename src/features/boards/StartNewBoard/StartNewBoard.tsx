import { Button } from '@components';
import { StartNewBoardContainer, ContentWrapper, Title } from './StartNewBoard.styles'

const StartNewBoard = () => {
    return (
        <StartNewBoardContainer>
            <ContentWrapper>
                <Title>
                    Чтобы начать, создайте новую доску
                </Title>
                <Button
                    title='Создать доску'
                    type='button'
                    isDisabled={false}
                />
            </ContentWrapper>
        </StartNewBoardContainer>
    )
}

export default StartNewBoard