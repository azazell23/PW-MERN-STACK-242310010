import { BookCard } from "./bookcard";

export function FeaturedBooksSection() {
  return (
    <section id="books" className="py-5">
      <div className="container">
        <div className="row mb-5">
          <div className="col">
            <h2 className="fw-bold text-center">Featured Books</h2>
            <p className="text-center text-muted">
              Handpicked selections just for you
            </p>
          </div>
        </div>
        <div className="row g-4">
          {ListBooks.map((book) => (
            <div key={book.id} className="col-md-6 col-lg-3">
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ListBooks = [
  {
    id: 1,
    title: "Modern React Architecture",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80",
    author: "Elena Rodriguez",
    is_free: false,
    sinopsis:
      "Learn advanced component design, custom hooks, and state management techniques for scalable frontend development.",
    rating: 4.8,
    views: 14200,
  },
  {
    id: 2,
    title: "Applied Cryptography Fundamentals",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
    author: "Marcus Wei",
    is_free: true,
    sinopsis:
      "A practical introduction to RSA, AES, and SHA-256 algorithms with implementation guides and modular arithmetic breakdowns.",
    rating: 4.9,
    views: 8900,
  },
  {
    id: 3,
    title: "Mastering the Damiano Defense",
    img: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&q=80",
    author: "Julian Vance",
    is_free: false,
    sinopsis:
      "A deep dive into the board analysis and opening sequences of one of chess's most analytical defenses.",
    rating: 4.5,
    views: 3420,
  },
  {
    id: 4,
    title: "Enterprise Laravel & Node.js",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
    author: "Sarah Jenkins",
    is_free: true,
    sinopsis:
      "Scaling backend architectures utilizing Eloquent ORM, secure middleware, and robust database migrations.",
    rating: 4.7,
    views: 15600,
  },
  {
    id: 5,
    title: "Reverse Engineering & Binary Analysis",
    img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&q=80",
    author: "Dr. Alan Turing",
    is_free: false,
    sinopsis:
      "Explore low-level programming, stack analysis, x64 assembly, and binary patching for ethical learning.",
    rating: 4.9,
    views: 6750,
  },
  {
    id: 6,
    title: "Optimizing Electro Builds",
    img: "https://images.unsplash.com/photo-1614088058288-0f04dc2f8fbd?w=400&q=80",
    author: "Li Hua",
    is_free: true,
    sinopsis:
      "Maximize your damage output with deep dives into weapon scaling, artifact domains, and team compositions.",
    rating: 4.6,
    views: 42000,
  },
];
