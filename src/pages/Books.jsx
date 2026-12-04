import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../pages/css/book.css";

function Books() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        axios.get("https://openlibrary.org/search.json?q=programming")
            .then((response) => {
                setBooks(response.data.docs);
            })
            .catch((error) => {
                console.log(error);
                setError("Failed to load books.");
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <p className="message">Loading...</p>;
    }

    if (error) {
        return <p className="message">{error}</p>;
    }

    return (
        <div className="books-page">

            <h1>Explore Books</h1>

            <div className="books-container">

                {books.map((book) => {

                    const id = book.key.split("/").pop();

                    return (
                        <div key={book.key} className="book-card">

                            <Link to={`/books/${id}`}>

                                {book.cover_i ? (
                                    <img
                                        src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                        alt={book.title}
                                    />
                                ) : (
                                    <div className="no-cover">No cover</div>
                                )}

                                <h3>{book.title}</h3>

                                <p>
                                    {book.author_name?.[0] || "Unknown Author"}
                                </p>

                            </Link>

                        </div>
                    );

                })}

            </div>

        </div>
    );
}

export default Books;