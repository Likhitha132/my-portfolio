import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    {/** the state is described as a boolean as to whether it is open or not*/}

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className = "navbar">
            <a className = "logo" href = "#home" onClick = {closeMenu}>
                LM
            </a>

            <button
                className = "hamburger"
                onClick = {toggleMenu}
                aria-label = {menuOpen ? "Close menu" : "Open menu"}
                aria-expanded = {menuOpen}
                aria-controls = "nav-links"
            >
                {/*{menuOpen ? "✕" : "☰"}*/}
                {menuOpen ? <X size = {26}/> : <Menu size = {26}/>}
            </button>

            <div
                id = "nav-links"
                className = {menuOpen ? "nav-links open" : "nav-links"}
            >
                <a href = "#home" onClick = {closeMenu}> Home </a>
                <a href = "#about" onClick = {closeMenu}> About </a>
                <a href = "#experience" onClick = {closeMenu}> Experience </a>
                <a href = "#projects" onClick = {closeMenu}> Projects </a>
                <a href = "#skills" onClick = {closeMenu}> Skills </a>
                <a href = "#education" onClick = {closeMenu}> Education </a>
                <a href = "#Research" onClick = {closeMenu}> Research </a>
                <a className = "nav-contact" href = "#contact" onClick = {closeMenu}> Contact </a>
            </div>
        </nav>
    );
}

export default Navbar;