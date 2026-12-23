import { useState } from "react";
import { useNavigate } from "react-router-dom";
import services from "../data/services";
import Footer from "../components/Footer";

function Home() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = ["All", ...new Set(services.map(service => service.category))];

    const filteredServices = services.filter(service => {
        const matchesSearch = service.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || service.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="home-container">
            <header className="header">
                <h1>Overseas Study</h1>
                <p>Your journey to international education starts here.</p>
                <p className="service-count">
                    Explore {services.length} services to plan your study abroad journey.
                </p>
                <p className="category-summary">
                    Categories: {categories.filter(item => item !== "All").join(" • ")}
                </p>
            </header>

            <section className="explore-section">
                <h2>Explore Our Services</h2>

                <input
                    type="text"
                    placeholder="Search services..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="categories">
                    {categories.map(item => (
                        <button
                            key={item}
                            className={category === item ? "active" : ""}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="service-list">
                    {filteredServices.length > 0 ? (
                        filteredServices.map(service => (
                            <div
                                className="service-card"
                                key={service.id}
                                onClick={() => navigate(`/details/${service.id}`)}
                                style={{ cursor: "pointer" }}
                            >
                                <h3>
                                    <span className="service-icon">{service.icon}</span>
                                    {service.name}
                                </h3>
                                <p>{service.description}</p>
                                <p>Category: {service.category}</p>
                                <h4>₹{service.price}</h4>
                            </div>
                        ))
                    ) : (
                        <p className="no-results">No services found. Try another search.</p>
                    )}
                </div>
            </section>
            <Footer />
        </div>
    );
}

export default Home;
