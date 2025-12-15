import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';

function Mininav() {
  return (
     <>
      <Navbar bg="success" data-bs-theme="dark">
        <Container className='cont'>
          <Navbar.Brand href="#home">starbucks</Navbar.Brand>
          
        </Container>
      </Navbar>
     
    </>
  );
}

export default Mininav;