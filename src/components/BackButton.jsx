
import { useNavigate } from "react-router-dom";

function BackButton({ fallback = "/" }) {
    const navigate = useNavigate();

    const handleBack = () => {
        const canGoBack = window.history.state?.idx > 0;

        if (canGoBack) {
            navigate(-1);
        } else {
            navigate(fallback);
        }
    };

    return (
        <button
            type="button"
            className="top-back-button"
            onClick={handleBack}
            aria-label="Go back"
        >
            ←
        </button>
    );
}

export default BackButton;
