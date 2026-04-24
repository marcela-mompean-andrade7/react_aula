import logo from '../../imagens/logo.svg';
import styled from 'styled-components';

const LogoImagens = styled.img`
    margin-right: 10px;
`
const LogoContainer = styled.div`
  display: flex;
  font-size: 30px;
`

function Logo() {
    return (
        <LogoContainer>
            <LogoImagens src={logo} alt='logo' />
            <p><strong>SENAI Books</strong></p>
        </LogoContainer>
    )
}

export default Logo