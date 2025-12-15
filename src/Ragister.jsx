import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
 import './App.css';
 import { Link } from "react-router-dom";

function Ragister() {
  return (
    <div className="form-container">
      <Form>
        <h5>Register</h5>

        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Full Name</Form.Label>
          <Form.Control type="text" placeholder="Enter full name" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Create password" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicConfirmPassword">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control type="password" placeholder="Re-enter password" />
        </Form.Group>

         <Link to="/BasicExample">Already have an account? Login</Link>
        <br /><br />


        <Button variant="primary" type="submit">
          Register
        </Button>
      </Form>
    </div>
  );
}

export default Ragister;
