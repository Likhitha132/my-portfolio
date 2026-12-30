import { Check, CircleDashed, Award } from "lucide-react";
import "./Education.css";

const completedCourses = [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Computing in Python",
    "Linear Algebra",
    "Multivariable Calculus",
    "Computing and Society - Ethics"
];

const upcomingCourses = [
    "Computer Organization and Programming",
    "Objects and Design",
    "Startup Lab",
    "Statistics and Applications"
];

const organizations = [
    "Big Data Big Impact (BDBI)",
    "Women @ College of Computing (W@CC)",
    "Georgia Tech Venture Capital (GTVC)",
    "Girls Who Code"
];

function Education () {
    return (
        <section className = "education" id = "education">
            <p className = "section-label"> 05 / Education </p>

            <h2> Always learning. </h2>

            <div className = "education-card">
                <div className = "education-header">
                    <div className = "university-logo">
                        <img src = "/images/gtech logo.png" alt = "Georgia Tech"/>
                    </div>

                    <div className = "university-info">
                        <h3> Georgia Institute of Technology </h3>

                        <p className = "degree">
                            Bachelor of Science in Computer Science
                        </p>

                        <div className = "location-graduation">
                            <p> Atlanta, Georgia </p>
                            <p> Expected Graduation: 2029 </p>
                        </div>
                    </div>
                </div>

                <div className = "academic-highlights">
                    <div className = "academic-highlight">
                        <p> GPA </p>

                        <h3>
                            4.0 <span className = "gpa-scale"> / 4.0 </span>
                        </h3>
                    </div>

                    <div className = "academic-highlight">
                        <p> Academic Achievement </p>

                        <h3 className = "academic-honor">
                            <Award size = {22}/>
                            Faculty Honors
                        </h3>
                    </div>
                </div>

                <div className = "education-threads">
                    <h4> CS Threads: </h4>

                    <div className = "thread-list">
                        <span> Artificial Intelligence </span>
                        <span className = "thread-separator"> · </span>
                        <span> Information Internetworks </span>
                    </div>
                </div>

                <div className = "education-coursework">
                    <h4> Relevant Coursework </h4>

                    <div className = "coursework-layout">
                        <div className = "completed-coursework">
                            <div className = "coursework-heading">
                                <h5> Completed </h5>

                                <span className = "course-count">
                                    {String(completedCourses.length).padStart(2, "0")}
                                </span>
                            </div>

                            <ul className = "completed-course-list">
                                {completedCourses.map((course) => (
                                    <li key = {course}>
                                        <Check size = {17}/>
                                        <span> {course} </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className = "upcoming-coursework">
                            <div className = "coursework-heading">
                                <h5> Upcoming </h5>

                                <span className = "course-count">
                                    {String(upcomingCourses.length).padStart(2, "0")}
                                </span>
                            </div>

                            <p className = "course-semester">
                                Spring 2027
                            </p>

                            <ul className = "upcoming-course-list">
                                {upcomingCourses.map((course) => (
                                    <li key = {course}>
                                        <CircleDashed size = {16}/>
                                        <span> {course} </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className = "education-organizations">
                    <h4> University Involvement </h4>

                    <ul className = "organization-list">
                        {organizations.map((organization) => (
                            <li key = {organization}>
                                {organization}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Education;