
import { useLocation, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function Confirmation() {
    const location = useLocation();
    const navigate = useNavigate();


    const request = location.state;

    if (!request) {
        return (
            <div className="home-container">
                <h2>No request found.</h2>
                <button onClick={() => navigate("/")}>
                    Go Home
                </button>
            </div>
        );
    }

    return (
        <div className="home-container">
            <BackButton />
            <header className="header">
                <h1>Request Submitted!</h1>
                <p>Your enquiry has been recorded successfully.</p>
            </header>

            <section className="explore-section">
                <h2>Thank You, {request.name}!</h2>

                <p>Your request for the following service was submitted:</p>

                <h3>{request.serviceName}</h3>

                <button
                    className="request-button"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>
            </section>
            <Footer />
        </div>
    );
}

export default Confirmation;
