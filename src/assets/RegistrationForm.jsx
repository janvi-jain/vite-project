import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

function RegistrationForm() {

  return (
    <Form>

      <Row className="g-4">

        <Col md={6}>
          <Form.Group>
            <Form.Label className='fw-semibold'>
              Full Name
            </Form.Label>

            <Form.Control
              type="text"
              placeholder="Enter your name"
              className='py-2 rounded-3'
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label className='fw-semibold'>
              Email Address
            </Form.Label>

            <Form.Control
              type="email"
              placeholder="Enter your email"
              className='py-2 rounded-3'
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group>
            <Form.Label className='fw-semibold'>
              Age
            </Form.Label>

            <Form.Control
              type="number"
              placeholder="Enter age"
              className='py-2 rounded-3'
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group>
            <Form.Label className='fw-semibold'>
              City
            </Form.Label>

            <Form.Select className='py-2 rounded-3'>
              <option>Select City</option>
              <option>Surat</option>
              <option>Ahmedabad</option>
              <option>Pune</option>
              <option>Delhi</option>
              <option>Jaipur</option>
              <option>Chennai</option>
              <option>Hyderabad</option>
              <option>Lucknow</option>
              <option>Noida</option>
              <option>Bangalore</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group>
            <Form.Label className='fw-semibold'>
              Role
            </Form.Label>

            <Form.Select className='py-2 rounded-3'>
              <option>Select Role</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>UI Designer</option>
              <option>Full Stack Developer</option>
              <option>Data Analyst</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12}>
          <Form.Check
            type="checkbox"
            label="I agree to terms & conditions"
            className='fw-medium'
          />
        </Col>

        <Col xs={12}>
          <div className='d-flex gap-3 flex-wrap'>

            <Button
              variant="dark"
              type="submit"
              className='px-4 py-2 rounded-3'
            >
              Submit
            </Button>

            <Button
              variant="outline-secondary"
              type="reset"
              className='px-4 py-2 rounded-3'
            >
              Reset
            </Button>

          </div>
        </Col>

      </Row>

    </Form>
  );
}

export default RegistrationForm;