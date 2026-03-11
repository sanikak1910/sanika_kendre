import React from "react";
import './styles/Main.scss';
// import girl from "./assets/portfolio-girl.jpeg";
import { Facebook, LinkedIn, Twitter, Instagram, GitHub } from "@mui/icons-material";
const Main = () => {
    return (
        <div className="main-container">
            <div className="main-content">
                <h1>Hi, My name is</h1>
                <h1>Sanika.</h1>
            </div>
            <div className="social-media-icons">
                <div className="icons">
                    <LinkedIn></LinkedIn>
                    <GitHub></GitHub>
                </div>

            </div>
        </div>
    )
}
export default Main