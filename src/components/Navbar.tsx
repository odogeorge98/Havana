import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.jpg";
import "./Navbar.css";

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/dishes", label: "Dishes" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
    }, [open]);

    return (
        <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
            <div className="container navbar__row">
                <NavLink to="/" className="navbar__brand" onClick={() => setOpen(false)}>
                    <img
                        src={logo}
                        alt="Ember & Ash"
                        className="navbar__logo"
                    />
                    <span>
                        <span className="navbar__brand-accent">HAVANA</span>
                    </span>
                </NavLink>

                <nav className="navbar__links" aria-label="Primary">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === "/"}
                            className={({ isActive }) =>
                                `navbar__link ${isActive ? "is-active" : ""}`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <a href="/dishes" className="btn btn-primary navbar__cta">
                    Order Now
                </a>

                <button
                    className={`navbar__toggle ${open ? "is-open" : ""}`}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span className="navbar__toggle-line" />
                    <span className="navbar__toggle-line" />
                    <span className="navbar__toggle-line" />
                </button>
            </div>

            <div className={`navbar__mobile ${open ? "is-open" : ""}`}>
                <nav aria-label="Mobile">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === "/"}
                            className={({ isActive }) =>
                                `navbar__mobile-link ${isActive ? "is-active" : ""}`
                            }
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <a
                        href="/dishes"
                        className="btn btn-primary navbar__mobile-cta"
                        onClick={() => setOpen(false)}
                    >
                        Order Now
                    </a>
                </nav>
            </div>
        </header>
    );
}