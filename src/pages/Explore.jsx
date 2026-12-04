
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "../styles/explore.css";
import { getAllPlaces, getAllCategories } from "../services/placeService";

/* ---------- Small icon / star components ---------- */

function Stars({ rating }) {
  const value = rating ?? 0;
  const percent = Math.min(100, Math.max(0, (value / 5) * 100));

  return (
    <span
      className="stars"
      aria-label={
        rating == null
          ? "No rating yet"
          : `Rated ${value.toFixed(1)} out of 5`
      }
    >
      <span className="stars-empty">★★★★★</span>
      <span className="stars-filled" style={{ width: `${percent}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

function PinIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0-5z" />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={filled ? "#e0364a" : "none"}
      stroke={filled ? "#e0364a" : "#234b3c"}
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 5.5 3 2-1.9 3.5-3 5.5-3C21 5 22.8 8.6 21.5 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

/* ---------- Custom Dropdown ---------- */

function FilterSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const choose = (v) => {
    onChange(v);
    setOpen(false);
  };

  return (
    <div className="fs" ref={ref}>
      <button
        type="button"
        className={`fs-trigger${open ? " is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="fs-label">{selected.label}</span>

        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul className="fs-menu" role="listbox">
          {options.map((o) => (
            <li
              key={o.value}
              role="option"
              tabIndex={0}
              aria-selected={o.value === value}
              className={`fs-option${
                o.value === value ? " is-selected" : ""
              }`}
              onClick={() => choose(o.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  choose(o.value);
                }
              }}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Sorting Options ---------- */

const sortOptions = [
  { value: "default", label: "Default order" },
  { value: "name", label: "Name (A–Z)" },
  { value: "rating", label: "Top rated" },
];

/* ---------- Explore Page ---------- */

function Explore() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [places, setPlaces] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );

  const [selectedCity, setSelectedCity] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);

  /* Load data from db.json */

  useEffect(() => {
    const fetchData = async () => {
      try {
        const placesData = await getAllPlaces();
        const categoriesData = await getAllCategories();

        const visiblePlaces = placesData.filter(
          (place) =>
            !place.status ||
            place.status.toLowerCase() === "approved"
        );

        setPlaces(visiblePlaces);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  /* Update search and category when URL changes */

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setSelectedCategory(searchParams.get("category") || "");
    setSelectedCity("");
  }, [searchParams]);

  /* Favorites */

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  /* Cities */

  const cities = [
    ...new Set(places.map((place) => place.city).filter(Boolean)),
  ];

  /* Categories */

  const usedCategories = categories.filter((category) =>
    places.some(
      (place) =>
        String(place.categoryId) === String(category.id)
    )
  );

  const categoryOptions = [
    { value: "", label: "All categories" },
    ...usedCategories.map((c) => ({
      value: String(c.id),
      label: c.name,
    })),
  ];

  /* City Options */

  const cityOptions = [
    { value: "", label: "All cities" },
    ...cities.map((c) => ({
      value: c,
      label: c,
    })),
  ];

  /* Filter Places */

  const filteredPlaces = places
    .filter((place) =>
      `${place.name} ${place.city} ${place.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
    .filter((place) =>
      selectedCategory
        ? String(place.categoryId) === String(selectedCategory)
        : true
    )
    .filter((place) =>
      selectedCity ? place.city === selectedCity : true
    );

  /* Sorting */

  const sortedPlaces = [...filteredPlaces].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "rating") {
      return (b.rating ?? 0) - (a.rating ?? 0);
    }

    return 0;
  });

  /* Page */

  return (
    <div className="explore-page">
      <h1>Explore places</h1>

      <div className="explore-toolbar">
        <div className="explore-search">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8a8a80"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>

          <input
            type="text"
            placeholder="Search places by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="explore-filters">
          <FilterSelect
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={categoryOptions}
          />

          <FilterSelect
            value={selectedCity}
            onChange={setSelectedCity}
            options={cityOptions}
          />

          <FilterSelect
            value={sortBy}
            onChange={setSortBy}
            options={sortOptions}
          />
        </div>
      </div>

      <p className="explore-count">
        {sortedPlaces.length}{" "}
        {sortedPlaces.length === 1 ? "place" : "places"} found
      </p>

      <div className="explore-places">
        {sortedPlaces.length > 0 ? (
          sortedPlaces.map((place) => {
            const category = categories.find(
              (item) =>
                String(item.id) === String(place.categoryId)
            );

            const rating =
              place.rating != null
                ? Number(place.rating)
                : null;

            const reviews = place.reviewCount ?? 0;
            const isFavorite = favorites.includes(place.id);

            return (
              <article
                 className="place-card"
                 key={place.id}
                 onClick={() => navigate(`/placeDetails/${place.id}`)}
                 style={{ cursor: "pointer" }}
              >
                <div className="place-card-media">
                  {place.images?.[0] ? (
                    <img
                      src={place.images[0]}
                      alt={place.name}
                    />
                  ) : (
                    <div className="place-card-placeholder" />
                  )}

                  {category && (
                    <span className="place-card-badge">
                      {category.name}
                    </span>
                  )}

                  <button
                    type="button"
                    className="place-card-heart"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(place.id);
                     }}
                    aria-label={
                      isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={isFavorite}
                  >
                    <HeartIcon filled={isFavorite} />
                  </button>
                </div>

                <div className="place-card-body">
                  <h3>{place.name}</h3>

                  {place.city && (
                    <p className="place-card-city">
                      <PinIcon />
                      {place.city}
                    </p>
                  )}

                  <div className="place-card-rating">
                    <Stars rating={rating} />

                    {rating != null ? (
                      <>
                        <span className="rating-value">
                          {rating.toFixed(1)}
                        </span>

                        <span className="rating-count">
                          ({reviews})
                        </span>
                      </>
                    ) : (
                      <span className="rating-count">
                        No reviews yet
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <p className="explore-empty">
            No places match your search. Try a different name,
            category or city.
          </p>
        )}
      </div>
    </div>
  );
}

export default Explore;
