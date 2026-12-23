
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import courses from "../data/courses.js";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function Explore() {
    const navigate = useNavigate();
    const location = useLocation();

    const [search, setSearch] = useState(location.state?.search || "");
    const [country, setCountry] = useState("All");

    // Get available countries from course data
    const countries = [
        "All",
        ...new Set(courses.map(course => course.country))
    ];

    // Search and filter courses
    const filteredCourses = courses.filter(course => {
        const searchText = search.trim().toLowerCase();

        const matchesSearch =
            course.name.toLowerCase().includes(searchText) ||
            course.university.toLowerCase().includes(searchText) ||
            course.country.toLowerCase().includes(searchText);

        const matchesCountry =
            country === "All" || course.country === country;

        return matchesSearch && matchesCountry;
    });

    const clearSearch = () => {
        setSearch("");
        setCountry("All");
    };

    return (
        <div className="home-container">

            <BackButton />

            <header className="header">
                <h1>Explore Courses</h1>
                <p>
                    Find courses and universities around the world.
                </p>
            </header>

            <section className="explore-section">

                <h2>Find Your Course</h2>

                <input
                    type="text"
                    placeholder="Search courses, universities or countries..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <h3>Filter by Country</h3>

                <div className="categories">
                    {countries.map(item => (
                        <button
                            key={item}
                            className={country === item ? "active" : ""}
                            onClick={() => setCountry(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <h2>
                    Available Courses ({filteredCourses.length})
                </h2>

                {search || country !== "All" ? (
                    <button
                        className="back-button"
                        onClick={clearSearch}
                    >
                        Clear Search and Filters
                    </button>
                ) : null}

                <div className="service-list">

                    {filteredCourses.length > 0 ? (

                        filteredCourses.map(course => (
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
                                    View Course Details
                                </button>

                            </div>
                        ))

                    ) : (

                        <p className="no-results">
                            No courses found. Try another search.
                        </p>

                    )}

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Explore;
