
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import services from "../data/services";
import BackButton from "../components/BackButton";
import Footer from "../components/Footer";

function Request() {
    const { id } = useParams();
    const navigate = useNavigate();

    const service = services.find(item => item.id === Number(id));

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        country: ""
    });

    const [errors, setErrors] = useState({});

    if (!service) {
        return <h2>Service not found</h2>;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = "Enter exactly 10 digits";
        }

        if (!formData.country.trim()) {
            newErrors.country = "Preferred country is required";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        navigate("/confirmation", {
            state: {
                serviceName: service.name,
                name: formData.name
            }
        });
    };

    return (
        <div className="home-container">
            <BackButton />
            <header className="header">
                <h1>Service Request</h1>
                <p>Submit your overseas study enquiry.</p>
            </header>

            <section className="explore-section">
                <h2>{service.name}</h2>
                <h3>Price: ₹{service.price}</h3>

                <form onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                    />

                    {errors.name && <p className="error-message">{errors.name}</p>}

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    {errors.email && <p className="error-message">{errors.email}</p>}

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                    />

                    {errors.phone && <p className="error-message">{errors.phone}</p>}

                    <label>Preferred Country</label>
                    <input
                        type="text"
                        name="country"
                        placeholder="Example: Canada"
                        value={formData.country}
                        onChange={handleChange}
                    />

                    {errors.country && <p className="error-message">{errors.country}</p>}

                    <button type="submit" className="request-button">
                        Submit Request
                    </button>
                </form>

                <button
                    className="back-button"
                    onClick={() => navigate(`/details/${service.id}`)}
                >
                    Back to Details
                </button>
            </section>
            <Footer />
        </div>
    );
}

export default Request;
