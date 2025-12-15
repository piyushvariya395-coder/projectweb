import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Mininav from './Mininav';
import BasicExample from './BasicExample';
import { useNavigate } from 'react-router-dom';


function NavScrollExample() {

  const navigate = useNavigate();
  const handleLoginClick = () => {
    navigate('/BasicExample'); // Navigate to login page
  };

  return (
    <>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
       <img src="starbuck.png" alt="" style={{width:'40px;', height:'40px;'}}></img>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0" 
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            
            <Nav.Link href="#action1" >Home</Nav.Link>
            <Nav.Link href="#action2" >gift</Nav.Link>
            <Nav.Link href="#action2" >order</Nav.Link>
             <Nav.Link href="#action2" >pay</Nav.Link>
             <Nav.Link href="#action2" >store</Nav.Link>
              <Nav.Link href="#action2" >corporate gift</Nav.Link> 
              
          </Nav>
          <Form className="d-flex">
           
            <Button onClick={handleLoginClick}>LOGIN</Button>
            </Form>
        </Navbar.Collapse>
      </Container>
      
    </Navbar>
    <div  className="mininav-slide">
     <Mininav/>
     </div>
     </>
  );
}

export default NavScrollExample;