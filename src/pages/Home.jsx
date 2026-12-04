import booksImage from "../assets/books.jpg";
import "./css/home.css";

function Home() {
    return (
        <div className="home">

            <img src={booksImage} alt="Books" />

            <h1>Welcome to Book Explorer!</h1>

            <p>
                Browse books and view their details using Open Library API.
            </p>

        </div>
    );
}

export default Home;