import TopBackground from "../../components/TopBackground";
import { useEffect, useState } from "react";
import api from "../../services/api";
import moment from "moment-timezone";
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
    }, [])

    async function deleteUser(id) {
        await api.delete(`/usuarios/${id}`)
        const updatedUsers = users.filter(user => user.id !== id)
        getUsers(deleteUser)
    }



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
                            <p><span>Criado em:</span> {moment(user.dataDeCriacao).tz("America/Sao_Paulo").format("DD/MM/YYYY")}</p>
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
