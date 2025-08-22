import TopBackground from "../../components/TopBackground";
import { useEffect, useState } from "react";
import api from "../../services/api";
import { data } from "react-router-dom";
import {
    Avatar,
    CardUser,
    Container,
    ContainerUsers,
    Lixeira,
    Title,
} from "./style";
import { Button } from "../../components/Button/styles";
import Trash from "../../assets/trash.png";
import moment from "moment";
import { useNavigate } from "react-router-dom";

export default function ListUsers() {
    const navigate = useNavigate();

    const [users, setUser] = useState([]);

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get("/usuarios");
            setUser(data);
        }
        getUsers(data);
    }, []);

    return (
        <Container>
            <TopBackground />
            <Title>Listagem de Usuários</Title>
            <ContainerUsers>
                {users.map((user) => (
                    <CardUser key={user.id}>
                        <Avatar
                            src={`https://avatar.iran.liara.run/public?username=${user.name}`}
                        />
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                            <p>{moment(user.dataDeCriacao).format("DD/MM/YYYY")}</p>
                        </div>
                        <Lixeira src={Trash} alt="icone-lixeira" />
                    </CardUser>
                ))}
            </ContainerUsers>

            <Button type="button" onClick={() => navigate("/")}>
                Voltar
            </Button>
        </Container>
    );
}
