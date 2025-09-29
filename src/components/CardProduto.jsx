import React, { useState } from 'react';
import styled from 'styled-components';

// Container do card
const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  width: 220px;
  text-align: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
`;

// Nome do produto
const NomeProduto = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 8px;
`;

// Preço
const Preco = styled.p`
  font-size: 1rem;
  color: #555;
  margin-bottom: 12px;
`;

// Botão
const Botao = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  background-color: ${props => (props.adicionado ? '#198754' : '#6c757d')};
  transition: background-color 0.3s ease;

  &:hover {
    opacity: 0.9;
  }
`;

const CardProduto = ({ nome, preco }) => {
  const [adicionado, setAdicionado] = useState(false);

  const handleClick = () => {
    setAdicionado(!adicionado);
  };

  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>R$ {preco}</Preco>
      <Botao adicionado={adicionado} onClick={handleClick}>
        {adicionado ? 'Adicionado' : 'Adicionar ao carrinho'}
      </Botao>
    </Card>
  );
};

export default CardProduto;
