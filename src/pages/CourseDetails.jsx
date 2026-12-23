
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import courses from "../data/courses.js";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function CourseDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const course = courses.find(item => item.id === Number(id));

    const [shortlisted, setShortlisted] = useState(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("shortlistedCourses") || "[]"
            );
            return saved.includes(Number(id));
        } catch {
            return false;
        }
    });

    if (!course) {
        return (
            <div className="home-container">
                <BackButton />
                <section className="explore-section">
                    <h2>Course Not Found</h2>
                    <p>Sorry, the requested course could not be found.</p>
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

    const handleShortlist = () => {
        let saved = [];

        try {
            saved = JSON.parse(
                localStorage.getItem("shortlistedCourses") || "[]"
            );
        } catch {
            saved = [];
        }

        let updated;

        if (saved.includes(course.id)) {
            updated = saved.filter(item => item !== course.id);
            setShortlisted(false);
        } else {
            updated = [...saved, course.id];
            setShortlisted(true);
        }

        localStorage.setItem(
            "shortlistedCourses",
            JSON.stringify(updated)
        );
    };

    return (
        <div className="home-container">

            <BackButton />

            <header className="header">
                <h1>Course Details</h1>
                <p>
                    Explore programme information before making a decision.
                </p>
            </header>

            <section className="explore-section">

                <h2>{course.name}</h2>

                <h3>University</h3>
                <p>{course.university}</p>

                <h3>Study Destination</h3>
                <p>{course.country}</p>

                <h3>About This Course</h3>
                <p>{course.description}</p>

                <h3>Course Duration</h3>
                <p>{course.duration}</p>

                <h3>Tuition Fees</h3>
                <p>{course.tuitionFee}</p>

                <h3>Eligibility Requirements</h3>
                <p>{course.eligibility}</p>

                <h3>Official University Website</h3>
                <p>
                    Check the latest course information, fees and admission
                    requirements directly on the university website.
                </p>

                <a
                    href={course.source}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Official University Website
                </a>

                <button
                    className="request-button"
                    onClick={handleShortlist}
                >
                    {shortlisted
                        ? "Remove from Shortlist"
                        : "Add to Shortlist"}
                </button>

                <button
                    className="back-button"
                    onClick={() => navigate("/shortlist")}
                >
                    View My Shortlist
                </button>

                <button
                    className="back-button"
                    onClick={() => navigate("/explore")}
                >
                    Explore More Courses
                </button>

            </section>

            <Footer />

        </div>
    );
}

export default CourseDetails;
