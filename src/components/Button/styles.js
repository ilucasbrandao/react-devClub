import styled from "styled-components";

export const Button = styled.button`
  border: ${(props) => (props.theme === "primary" ? "none" : "1px solid #fff")};
  background: ${(props) =>
    props.theme === "primary"
      ? "linear-gradient(180deg, #fe7e5d 0%, #7f3841 100%)"
      : "transparent"};
  font-size: 16px;
  color: #fff;
  padding: 16px 32px;
  width: auto;
  cursor: pointer;
  border-radius: 30px;
  transition: all 0.2s ease;

  &:hover {
    ${(props) =>
      props.theme === "primary"
        ? `
          opacity: 0.8;
          transform: translateY(-2px);
        `
        : `
          color: #fff;
          background: #7f3841;
        `}
  }

  &:active {
    opacity: 0.5;
    transform: translateY(0);
  }
`;
