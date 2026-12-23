
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import courses from "../data/courses.js";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function Shortlist() {
    const navigate = useNavigate();

    const [shortlisted, setShortlisted] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shortlistedCourses") || "[]"
            );
        } catch {
            return [];
        }
    });

    // Get saved courses
    const savedCourses = courses.filter(course =>
        shortlisted.includes(course.id)
    );

    // Remove a course from shortlist
    const removeCourse = (id) => {
        const updated = shortlisted.filter(item => item !== id);

        localStorage.setItem(
            "shortlistedCourses",
            JSON.stringify(updated)
        );

        setShortlisted(updated);
    };

    return (
        <div className="home-container">

            <BackButton />

            <header className="header">
                <h1>My Shortlisted Courses</h1>
                <p>
                    Keep track of courses you are interested in.
                </p>
            </header>

            <section className="explore-section">

                <h2>
                    Saved Courses ({savedCourses.length})
                </h2>

                {savedCourses.length > 0 ? (

                    <div className="service-list">

                        {savedCourses.map(course => (
                            <div className="service-card" key={course.id}>

                                <h3>{course.name}</h3>

                                <p>
                                    University: {course.university}
                                </p>

                                <p>
                                    Country: {course.country}
                                </p>

                                <p>
                                    Duration: {course.duration}
                                </p>

                                <h4>
                                    Tuition: {course.tuitionFee}
                                </h4>

                                <button
                                    onClick={() =>
                                        navigate(`/details/${course.id}`)
                                    }
                                >
                                    View Details
                                </button>

                                <button
                                    className="back-button"
                                    onClick={() => removeCourse(course.id)}
                                >
                                    Remove from Shortlist
                                </button>

                            </div>
                        ))}

                    </div>

                ) : (

                    <div className="service-card">
                        <h3>No Courses Shortlisted Yet</h3>

                        <p>
                            You haven't saved any courses yet.
                            Explore available courses and add your favourites
                            to your shortlist.
                        </p>
                    </div>

                )}

                <button
                    className="request-button"
                    onClick={() => navigate("/explore")}
                >
                    Explore Courses
                </button>

            </section>

            <Footer />

        </div>
    );
}

export default Shortlist;
