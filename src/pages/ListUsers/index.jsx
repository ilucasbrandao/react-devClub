import TopBackground from "../../components/TopBackground";
import { useEffect, useState } from "react";
import api from "../../services/api";
import TitleDefault from '../../components/Title'
import { data } from "react-router-dom";

export default function ListUsers() {
    const [users, setUser] = useState([])



    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get("/usuarios");
            console.log(data);
        }
        getUsers(data);
    }, []);

    return (
        <div>
            <TopBackground />
            <TitleDefault>Listagem de usuários</TitleDefault>

            {users.map((user) => (
                <div key={user.id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                    <p>{user.dataDeCriacao}</p>
                </div>
            ))}
        </div>
    );
}
