import { Navbar, Container, Nav } from "react-bootstrap";

function MyNavbar  ()  {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="sticky-top shadow-sm">
        <Container>
            <Navbar.Brand href="/">InfoTerkini</Navbar.Brand>
            <Nav className="me-auto">
                <Nav.Link herf="/">Home</Nav.Link>
                <Nav.Link herf="/katagori/teknologi">Teknologi</Nav.Link>
                <Nav.Link herf="/kategori/olahraga">Olahraga</Nav.Link>
                <Nav.Link herf="/kategori/politik">Politik</Nav.Link>
            </Nav>
        </Container>
    </Navbar>
  )
}
export default MyNavbar;