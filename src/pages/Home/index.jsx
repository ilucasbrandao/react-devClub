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

  async function registerNewUser() {
    try {
      const user = await api.post("http://localhost:3000/usuarios", {
        name: inputName.current.value,
        dataDeCriacao: new Date(inputDataDeCriacao.current.value),
        email: inputEmail.current.value,
        password: inputPassword.current.value
      });

      console.log("Usuário cadastrado:", user.data);
    } catch (error) {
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
