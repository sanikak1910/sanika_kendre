import React from "react";
import './styles/Skill.scss'

const Skill = () => {
    return (
        <div class='skills-main'>
            <div className="skills-title">
                <h1>Skills</h1>
            </div>
            <div className="skills">
                <div className="technical-skills">
                    <div className="title">
                        <h2>Technical Skills</h2> 
                    </div>
                    <div className="heading">
                        <h3>Web Development</h3>
                        <ul>
                            <li className="list-name">HTML</li>
                            <li className="list-name">CSS</li>
                            <li className="list-name">Javascript</li>
                        </ul>
                    </div>
                    <div className="heading">
                        <h3>Software Development</h3>
                        <ul>
                            <li className="list-name">Java</li>
                            <li className="list-name">C++</li>
                            <li className="list-name">Python</li>
                            <li className="list-name">MySQL</li>

                        </ul>
                    </div>
                    <div className="heading">
                        <h3>AI / Data Science</h3>
                        <ul>
                            <li className="list-name">ML</li>
                            <li className="list-name">Pandas</li>
                            <li className="list-name">Numpy</li>
                            <li className="list-name">Matplotlib</li>
                            <li className="list-name">Scikit-Learn</li>
                            <li className="list-name">Excel</li>
                            <li className="list-name">Power BI</li>
                            <li className="list-name">SQL</li>
                            <li className="list-name">Data Visualization</li>
                        </ul>
                    </div>
                </div>
                <div className="non-technical-skills">
                    <div className="title">
                        <h2>Non-Technical Skills</h2>
                    </div>
                    <div className="heading">
                        <h3>Soft Skills</h3>
                        <ul>
                            <li className="list-name">Problem Solving</li>
                            <li className="list-name">Communication</li>
                            <li className="list-name">Organization</li>
                        </ul>
                    </div>
                    <div className="heading">
                        {/* <h3>Soft Skills</h3> */}
                        <ul>
                            <li className="list-name">Team Work</li>
                            <li className="list-name">Adaptable</li>
                            <li className="list-name">Willing to Learn</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Skill;
