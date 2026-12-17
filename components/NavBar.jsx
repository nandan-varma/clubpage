import React, { useState } from 'react';
import {
  Collapse,
  Container,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem
} from 'reactstrap';

import PageLink from './PageLink';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="nav-container">
      <Navbar color="light" light expand="md">
        <Container>
          <NavbarBrand className="logo" />
          <NavbarToggler onClick={toggle} />
          <Collapse isOpen={isOpen} navbar>
            <Nav className="mr-auto" navbar>
              <NavItem>
                <PageLink href="/" className="nav-link" >
                  Home
                </PageLink>
              </NavItem>
              <NavItem>
                <PageLink href="/events" className="nav-link" >
                  Events
                </PageLink>
              </NavItem>
              <NavItem>
                <PageLink href="/references" className="nav-link" >
                  References
                </PageLink>
              </NavItem>
              <NavItem>
                <PageLink href="/about" className="nav-link" >
                  About
                </PageLink>
              </NavItem>
            </Nav>
          </Collapse>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavBar;
