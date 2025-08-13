import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import logoLight from "../../images/logo/light-logo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
import WalletConnect from "../walletConnect/index";
import { useEffect } from "react";
import { Button } from "react-bootstrap";

function NavBar({ theme, setTheme }) {
    // Theme Switch logic
    useEffect(() => {
        document.body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        setTheme(savedTheme);
    }, [setTheme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    return (
        <Navbar expand="lg" className="py-3">
            <Container>
                <Navbar.Brand href="#" className="me-lg-5">
                    <img className="logo" src={theme === "light" ? logoLight : logo} alt="logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="me-auto my-2 my-lg-0" navbarScroll>
                        <Nav.Link href="#action1">Marketplace</Nav.Link>
                        <Nav.Link href="#action2" className="px-lg-3">
                            About Us
                        </Nav.Link>
                        <Nav.Link href="#action3">Developers</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
                <div className="d-flex align-items-center order">
                    <span className="line d-lg-inline-block d-none"></span>
                    <i className="fa-regular fa-heart"></i>
                    <WalletConnect />
                    {/* Switcher btn */}
                    <Button variant="secondary" className="mx-2" onClick={toggleTheme}>
                        {theme === "light" ? "🌙" : "☀️"}
                    </Button>
                </div>
            </Container>
        </Navbar>
    );
}

export default NavBar;
