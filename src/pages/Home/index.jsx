import { useRef } from "react";
import api from "../../services/api";


import {
  Button,
  Container,
  ContainerInput,
  Field,
  Form,
  Input,
  InputLabel,
  Title,
  TopBackground,
} from "./styles";

import UsersImage from "../../assets/user2.png";

export default function Home() {
  const inputName = useRef(null);
  const inputDataDeCriacao = useRef(null);
  const inputEmail = useRef(null);

  async function registerNewUser() {
    try {
      const user = await api.post('http://localhost:3000/usuarios', {
        name: inputName.current.value,
        dataDeCriacao: new Date(inputDataDeCriacao.current.value),
        email: inputEmail.current.value
      });

      console.log("Usuário cadastrado:", user.data);
    }
    catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
    }
  }

  return (
    <Container>
      <TopBackground>
        <img src={UsersImage} />
      </TopBackground>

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
            <Input type="date" placeholder="Data da criação" ref={inputDataDeCriacao} />
          </Field>

        </ContainerInput>

        <div style={{ width: '100%' }}>
          <InputLabel>
            E-mail <span> *</span>
          </InputLabel>
          <Input type="email" placeholder="E-mail do usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser}>Cadastrar Usuário</Button>
      </Form >
    </Container >
  );
}
