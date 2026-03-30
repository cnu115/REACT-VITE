import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
type Props = {
  show: boolean;
  user:  {
    _id: string;
    name: string;
    email: string;
    age?: number;
  } | null;
  closeModal: () => void;
}
function UserEdit({ show, user, closeModal }: Props) {
  return (
    <Modal show={show} onHide={closeModal}>
      <Modal.Header closeButton>
        <Modal.Title>Edit User</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form className="mb-1">
          <Form.Group className="mb-1" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control name="email"
              type="email"
              value={user?.email}
              placeholder="Enter email" />
            <Form.Control.Feedback type="invalid">
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-1" controlId="formBasicName">
            <Form.Label>Name</Form.Label>
            <Form.Control name="Name"
              type="text"
              value={user?.name}
              placeholder="Enter Name" />
            <Form.Control.Feedback type="invalid">
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-1" controlId="formBasicAge">
            <Form.Label>age</Form.Label>
            <Form.Control
              value={user?.age}
              type="number"
              placeholder="age"
            />
            <Form.Control.Feedback type="invalid">
            </Form.Control.Feedback>
          </Form.Group>
        </Form>

      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={closeModal}>
          Close
        </Button>
        <Button variant="primary" >
          Save Changes
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default UserEdit;