import styled from "styled-components";

export const Container = styled.div`
  background-color: #181f36;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  padding: 20px;
  height: 100vh;
`;

export const TopBackground = styled.div`
  background: linear-gradient(to right, #fe7e5d, #7f3841);
  height: 30vh;
  width: 90vw;
  max-width: 800px;
  border-radius: 30px;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 100%;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 500px;
`;

export const Title = styled.h2`
  color: #fff;
  text-align: center;
  font-size: 38px;
  font-weight: 600;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px; /* espaço entre label e input */
  flex: 1;
  min-width: 200px;
`;

export const ContainerInput = styled.div`
  display: flex;
  gap: 20px;
  width: 100%;
  flex-wrap: wrap;
`;
export const Input = styled.input`
  border-radius: 10px;
  border: 1px solid #d2dae2;
  background-color: #fff;
  padding: 12px 20px;
  outline: none;
  width: 100%; /* ocupa apenas o espaço do "pai", respeitando o gap */
  box-sizing: border-box;
`;

export const Button = styled.button`
  border: none;
  background: linear-gradient(180deg, #fe7e5d 0%, #7f3841 100%);
  font-size: 16px;
  color: #fff;
  padding: 16px 32px;
  width: auto;
  cursor: pointer;
  border-radius: 30px;
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.8;
    transform: translateY(-2px);
  }

  &:active {
    opacity: 0.5;
    transform: translateY(0);
  }
`;
export const InputLabel = styled.label`
  color: #fff;
  font-size: 12px;
  font-weight: 500;

  span {
    color: #ef4f45;
    font-weight: bold;
  }
`;
