
import { useParams, useNavigate } from "react-router-dom";
import services from "../data/services";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function Details() {
    const { id } = useParams();
    const navigate = useNavigate();

    const service = services.find(item => item.id === Number(id));

    if (!service) {
        return <h2>Service not found</h2>;
    }

    return (
        <div className="home-container">
            <BackButton />
            <header className="header">
                <h1>Service Details</h1>
                <p>Explore the service before submitting your request.</p>
            </header>

            <section className="explore-section">
                <h2>{service.name}</h2>

                <p>{service.description}</p>

                <h3 className="details-heading">What You Get</h3>

                <div className="features-list">
                    {service.features.map((feature, index) => (
                        <p key={index}>
                            <span>✓</span> {feature}
                        </p>
                    ))}
                </div>

                <h3>Available Countries</h3>
                <p>{service.country}</p>

                <h3>Estimated Duration</h3>
                <p>{service.duration}</p>

                <h2>Price: ₹{service.price}</h2>

                <button
                    className="request-button"
                    onClick={() => navigate(`/request/${service.id}`)}
                >
                    Request This Service
                </button>

                <button
                    className="back-button"
                    onClick={() => navigate("/")}
                >
                    Back to Services
                </button>
            </section>
            <Footer />
        </div>
    );
}

export default Details;
