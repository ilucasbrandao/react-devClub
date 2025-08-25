import styled from "styled-components";

export const Container = styled.div`
  background-color: #181f36;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  padding: 20px;
`;
export const Title = styled.h2`
  color: #fff;
  text-align: center;
  font-size: 38px;
  font-weight: 600;
  margin-top: 30px;
`;
export const ContainerUsers = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 40px 0;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;
export const CardUser = styled.div`
  background-color: #252d48;
  padding: 16px;
  border-radius: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  max-width: 380px;

  h3 {
    color: #fff;
    font-size: 20px;
    text-transform: capitalize;
  }
  p {
    color: #fff;
    font-size: 14px;
    font-weight: 200;
  }

  span {
    color: darkgray;
    font-size: 10px;
  }
`;
export const Lixeira = styled.img`
  cursor: pointer;
  width: 24px;
  height: 24px;
  margin-left: 30px;
  filter: brightness(0) invert(1);

  &:hover {
    opacity: 0.8;
  }
  &:active {
    opacity: 0.5;
  }
`;

export const Avatar = styled.img`
  height: 80px;
`;
