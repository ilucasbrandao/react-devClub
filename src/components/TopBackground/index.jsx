import Background from './style'
import UsersImage from "../../assets/user2.png";


export default function TopBackground() {
    return (
        <Background>
            <img src={UsersImage} />
        </Background>
    )
}