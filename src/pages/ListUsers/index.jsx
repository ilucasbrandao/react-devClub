import TopBackground from "../../components/TopBackground";
import { useEffect, useState } from "react";
import api from "../../services/api";
import moment from "moment-timezone";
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

    const [users, setUsers] = useState([]);

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get("/usuarios");
            setUsers(data);
        }
        getUsers();
    }, []);

    async function deleteUser(id) {
        if (!confirm("Realmente deseja deletar este usuário?")) {
            return;
        }
        try {
            if (!id) {
                console.warn("ID do usuário está indefinido:", id);
                return;
            }

            console.log("Deletando usuário com ID:", id);
            await api.delete(`/usuarios/${id}`);

            const updatedUsers = users.filter(user => user.id !== id);
            setUsers(updatedUsers);
        } catch (error) {
            console.error("Erro ao deletar usuário:", error);
        }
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
                        {user.id && (
                            <Lixeira src={Trash} alt="icone-lixeira" onClick={() => deleteUser(user.id)} />
                        )}


                    </CardUser>
                ))}
            </ContainerUsers>

            <Button type="button" onClick={() => navigate("/")}>
                Voltar
            </Button>
        </Container>
    );
}
