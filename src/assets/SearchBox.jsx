import Form from 'react-bootstrap/Form';

function SearchBox() {
  return (
    <Form>
      <Form.Group className="mb-3" controlId="formGroupSearch">
        <Form.Control type="Text" placeholder="Search User Here...." />
      </Form.Group>
    </Form>
  );
}

export default SearchBox;