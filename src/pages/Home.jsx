
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import courses from "../data/courses.js";

function Home() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const destinations = [
        "USA",
        "UK",
        "Canada",
        "Australia",
        "Germany"
    ];

    // Display the first 3 actual courses from courses.js
    const popularCourses = courses.slice(0, 3);

    const handleSearch = () => {
        navigate("/explore", {
            state: { search }
        });
    };

    return (
        <div className="home-container">

            <header className="header">
                <h1>Global Course Finder</h1>

                <p>
                    Discover courses and universities for your
                    international education journey.
                </p>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search courses or universities..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />

                    <button onClick={handleSearch}>
                        Search
                    </button>
                </div>
            </header>

            <section className="explore-section">
                <h2>Explore Study Destinations</h2>

                <div className="categories">
                    {destinations.map((country) => (
                        <button
                            key={country}
                            onClick={() =>
                                navigate("/explore", {
                                    state: { search: country }
                                })
                            }
                        >
                            {country}
                        </button>
                    ))}
                </div>
            </section>

            <section className="explore-section">
                <h2>Popular Courses</h2>

                <div className="service-list">
                    {popularCourses.map((course) => (
                        <div className="service-card" key={course.id}>
                            <h3>{course.name}</h3>

                            <p>{course.university}</p>

                            <p>
                                Duration: {course.duration}
                            </p>

                            <p>
                                Study Destination: {course.country}
                            </p>

                            <button
                                onClick={() =>
                                    navigate(`/details/${course.id}`)
                                }
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </div>

                <button
                    className="request-button"
                    onClick={() => navigate("/explore")}
                >
                    Explore All Courses
                </button>
            </section>

            <Footer />

        </div>
    );
}

export default Home;
