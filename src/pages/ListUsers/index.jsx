import TopBackground from "../../components/TopBackground";
import { useEffect } from "react";
import api from "../../services/api";

export default function ListUsers() {
    useEffect(() => {
        async function getUsers() {
            const userFromApi = await api.get("/usuarios");
            console.log(userFromApi);
        }
        getUsers();
    }, []);

    return (
        <div>
            <TopBackground />
            <h1>Listagem de usuários</h1>
        </div>
    );
}
