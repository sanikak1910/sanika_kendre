import React, { useState, useContext, useEffect } from "react";
import './styles/Header.scss';
import { Close, MenuBookOutlined } from "@mui/icons-material";
import { Link } from 'react-router-dom';
import { ThemeToggleContext } from "../ThemeContext";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const Header = () => {
    const [active, setActive] = useState(false);
    const { toggleDark, setToggleDark } = useContext(ThemeToggleContext);

    const showMenu = () => {
        setActive(!active);
    };

    return (
        <div className="header_container">
            <div className="header">
                <div className="header_logo">
                    <h1>Sanika</h1>
                </div>

                <nav className={`navbar ${active ? "active" : ""}`}>
                    <ul>
                        <div className="closed">
                            <Close className='close' onClick={showMenu} />
                        </div>
                        <li><Link to='/' className="list-item"><b>Home</b></Link></li>
                        <li><Link to='/' className="list-item"><b>About</b></Link></li>
                        <li><Link to='/' className="list-item"><b>Projects</b></Link></li>
                        <li><Link to='/' className="list-item"><b>Contact</b></Link></li>
                    </ul>
                </nav>
                <button className="bg-icon" onClick={() => setToggleDark(prev => !prev)}>
                    {toggleDark ? <LightModeIcon /> : <DarkModeIcon />}
                </button>
                <div className="changer">
                    <MenuBookOutlined className="menu" onClick={showMenu} />
                </div>
            </div>
        </div>
    );
};

export default Header;
