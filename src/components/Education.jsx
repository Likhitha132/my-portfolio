import "./Education.css";

const completedCourses = [
    {
        code: "CS 1332",
        name: "Data Structures and Algorithms"
    },

    {
        code: "CS 1331",
        name: "Object-Oriented Programming"
    },

    {
        code: "CS 1301",
        name: "Computing in Python"
    },

    {
        code: "MATH 1554",
        name: "Linear Algebra"
    },

    {
        code: "MATH 2550",
        name: "Multivariable Calculus"
    },

    {
        code: "CS 3001",
        name: "Computing and Society - Ethics"
    }
];

const upcomingCourses = [
    {
        code: "CS 2110",
        name: "Computer Organization and Programming"
    },

    {
        code: "CS 2340",
        name: "Objects and Design"
    },

    {
        code: "CS 2071",
        name: "Startup Lab"
    },

    {
        code: "CEE 3770",
        name: "Statistics and Applications"
    }
];

const organizations = [
    "Big Data Big Impact (BDBI)",
    "Women @ College of Computing (W@CC)",
    "Georgia Tech Venture Capital (GTVC)",
    "Girls Who Code"
];

function Education() {
    return (
        <section className = "education" id = "education">
            <h2> Education. </h2>

            <div className = "education-card">
                <div className = "education-header">
                    <div className = "university-logo">
                        <img src = "/images/gtech logo.png" alt = "Georgia Tech"/>
                    </div>

                    <div className = "university-info">
                        <h3> Georgia Institute of Technology </h3>
                        <p className = "degree"> Bachelor of Science in Computer Science </p>
                        <div className = "location-graduation">
                            <p> Atlanta, Georgia </p>
                            <p> Expected Graduation: May, 2029 </p>
                        </div> 
                    </div>
                </div>

                <div className = "academic-highlights">
                    <div className = "academic-highlight">
                        <p> GPA </p>
                        <h3> 4.0 / 4.0 </h3>
                    </div>

                    <div className = "academic-highlight">
                        <p> Academic Achievement </p>
                        <h3> Faculty Honors </h3>
                    </div>
                </div>

                <div className = "education-threads">
                    <h4> Computer Science Threads </h4>

                    <div className = "thread-list">
                        <span> Artificial Intelligence </span>
                        <span> Information Internetworks </span>
                    </div>
                </div>

                <div className = "education-coursework">
                    <h4> Relevant Coursework </h4>

                    <p className = "course-status"> Completed </p>

                    <div className = "course-list">
                        {completedCourses.map((course) => (
                            <div className = "course-card" key = {course.code}>
                                <span className = "course-code"> {course.code} </span>
                                <span className = "course-name"> {course.name} </span>
                            </div>
                        ))}
                    </div>

                    <p className = "course-status"> Upcoming - Spring 2027 </p>

                    <div className = "course-list">
                        {upcomingCourses.map((course) => (
                            <div className = "course-card upcoming" key = {course.code}>
                                <span className = "course-code"> {course.code} </span>
                                <span className = "course-name"> {course.name} </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className = "education-organizations">
                    <h4> University Involvement </h4>

                    <div className = "organization-list">
                        {organizations.map((organization) => (
                            <div className = "organization-card" key = {organization}>
                                {organization}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Education;