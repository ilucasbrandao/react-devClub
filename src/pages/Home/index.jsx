import { useRef } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

import {
  Container,
  ContainerInput,
  Field,
  Form,
  Input,
  Title,
  InputLabel,
} from "./styles";

import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";

export default function Home() {
  const inputName = useRef(null);
  const inputDataDeCriacao = useRef(null);
  const inputEmail = useRef(null);
  const inputPassword = useRef(null)
  const navigate = useNavigate();

  function formatDate(date) {
    if (!date) return null;
    return new Date(date).toISOString().split("T")[0];
  }

  async function registerNewUser() {
    // pega os valores direto dos refs
    const name = inputName.current.value;
    const dataDeCriacao = inputDataDeCriacao.current.value;
    const email = inputEmail.current.value;
    const password = inputPassword.current.value;

    // validação
    if (!name || !email || !password) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    try {
      const response = await api.post("/usuarios", {
        name,
        dataDeCriacao: formatDate(dataDeCriacao),
        email,
        password,
      });

      alert("Usuário cadastrado com sucesso!");
      console.log("Usuário cadastrado:", response.data);

      // limpa os campos
      inputName.current.value = "";
      inputDataDeCriacao.current.value = "";
      inputEmail.current.value = "";
      inputPassword.current.value = "";
    } catch (error) {
      console.log("API base URL:", import.meta.env.VITE_API_BASE_URL);

      alert("Erro ao cadastrar usuário. Verifique os dados e tente novamente.");
      console.error("Erro ao cadastrar usuário:", error);
    }
  }

  return (
    <Container>
      <TopBackground />

      <Form>
        <Title>Cadastrar Usuário</Title>

        <ContainerInput>
          <Field>
            <InputLabel>
              Nome <span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do usuário" ref={inputName} />
          </Field>

          <Field>
            <InputLabel>
              Data de criação <span> *</span>
            </InputLabel>
            <Input
              type="date"
              placeholder="Data da criação"
              ref={inputDataDeCriacao}
            />
          </Field>
        </ContainerInput>

        <div style={{ width: "100%" }}>
          <InputLabel>
            E-mail <span> *</span>
          </InputLabel>
          <Input
            type="email"
            placeholder="E-mail do usuário"
            ref={inputEmail}
          />
          <InputLabel>
            Senha <span> *</span>
          </InputLabel>
          <Input
            type="password"
            placeholder="Senha do usuário"
            ref={inputPassword}
          />
        </div>

        <Button type="button" theme="primary" onClick={registerNewUser}>
          Cadastrar Usuário
        </Button>
      </Form>
      <Button type="button" onClick={() => navigate("/lista-de-usuarios")}>
        Listar Usuários
      </Button>
    </Container>
  );
}
