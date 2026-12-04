import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./css/BookDetails.css";

function BookDetails() {

    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        setLoading(true);
        setBook(null);
        setError("");

        axios.get(
            `https://openlibrary.org/works/${id}.json`,
            { signal: controller.signal }
        )
            .then((response) => {
                setBook(response.data);
                console.log(response.data);
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    console.log(error);
                    setError("Failed to load book details.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [id]);

    if (loading) {
        return <p className="message">Loading...</p>;
    }

    if (error || !book) {
        return (
            <div className="message">
                <p>{error || "Book not found."}</p>
                <Link to="/books">Back to Books</Link>
            </div>
        );
    }

    const description =
        (typeof book.description === "string"
            ? book.description
            : book.description?.value)
        || "No description available.";

    return (
        <div className="book-details">

            <h1>{book.title}</h1>

            {book.covers?.[0] > 0 ? (
                <img
                    src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt={book.title}
                />
            ) : (
                <div className="no-cover">No cover</div>
            )}

            <p>{description}</p>

            <Link to="/books" className="back-button">
                Back to Books
            </Link>

        </div>
    );
}

export default BookDetails;