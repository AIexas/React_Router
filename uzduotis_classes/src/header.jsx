import { useState } from 'react'
import './header.css';
import { Link } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
function Header() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Nav className="me-auto">
            <Link to="/">NavBar </Link> 
            <Link to="/crude">Crude </Link> 
            <Link to="/States">States </Link> 
             <Link to="/props">Props </Link> 
          </Nav>
        </Container>
      </Navbar>
      </>
  );
};

export default Header;