import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.js";
import { books } from "../books/booksData.js";

function Hero( ) {

  const {isAuthenticated}=useContext(AuthContext);

  const pinkButton =
  "pill border-transparent bg-lamp px-8 py-3 text-base text-lamp-foreground hover:opacity-90";
  return (
   <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 pt-28 pb-8 text-center">

  <p className="pointer-events-none absolute left-1/2 top-6 hidden -translate-x-1/2 font-serif text-3xl italic lg:block">
    The Shelf
</p>

     <h1 className="heading-display text-6xl leading-none md:text-8xl">
        Your Book Corner
      </h1>

      <p className="max-w-md font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
         Build your personal book collection,
         discover new reads, and share recommendations
         with fellow book lovers.
      </p>

      <p className="meta-volume">
          You have <span className="font-bold">{books.length}</span> books
      </p>
       {isAuthenticated?(
       <button className={pinkButton} type="button">
         Add a Book
       </button>
      ):(
      <Link className="pill px-8 py-3 text-base" to="/login">
        Log In
      </Link>
      )
        }
    </section>
  );
}

export default Hero;