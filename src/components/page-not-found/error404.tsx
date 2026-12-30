import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import "./error404.css";

export const Error404 = () => (
  <section className="not-found" aria-labelledby="not-found-title">
    <div className="not-found__copy">
      <h1 id="not-found-title" className="not-found__title">
        Page not found
      </h1>
      <p className="not-found__description">
        This page may have moved, or the link may be incorrect.
      </p>
      <Link className="not-found__home" to="/">
        <svg
          className="not-found__sense"
          viewBox="0 0 220 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M25 67 5 54 20 58 16 52 31 62Z" />
          <path d="M29 50 8 29 24 40 22 33 35 46Z" />
          <path d="M42 39 27 10 39 27 40 20 48 36Z" />
          <path d="M57 34 51 3 59 23 62 17 64 33Z" />
          <path d="M77 31 80 8 83 23 87 18 84 31Z" />
          <path d="M105 30 111 1 113 21 117 15 113 30Z" />
          <path d="M135 31 144 8 143 24 148 20 142 33Z" />
          <path d="M155 34 170 3 165 25 171 20 163 37Z" />
          <path d="M173 39 193 10 183 30 190 27 180 43Z" />
          <path d="M187 49 212 28 199 43 206 41 191 55Z" />
          <path d="M193 64 217 54 202 64 209 63 195 70Z" />
        </svg>
        <ArrowLeft aria-hidden={true} size={20} /> Back home
      </Link>
    </div>
    <img
      className="not-found__image"
      src="/page-not-found/page-not-found.webp"
      width="735"
      height="475"
      alt=""
    />
  </section>
);
