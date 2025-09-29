import React from 'react';
import CardProduto from './components/CardProduto';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  gap: 16px;
  padding: 32px;
  justify-content: center;
`;

function App() {
  return (
    <Container>
      <CardProduto nome="Camiseta Pet" preco="49,90" />
      <CardProduto nome="Coleira Estilosa" preco="29,90" />
      <CardProduto nome="Brinquedo Bola" preco="19,90" />
    </Container>
  );
}

export default App;
