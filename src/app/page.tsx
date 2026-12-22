"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

type Product = {
  id: string | number;
  name: string;
  price: number;
  image?: string;
  image_url?: string;
  category?: string;
};

const categories = [
  "Clay Make Dolls",
  "Marbles Dust Make Dolls",
  "Paper and Clay Mixing",
  "Paper Make Dolls",
  "Gift Items",
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="10.8" cy="10.8" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 3h2l2.5 12h12L21 7H5" />
      <circle cx="9" cy="19" r="1.3" />
      <circle cx="18" cy="19" r="1.3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1.1.4 2.1.8 3.1a2 2 0 0 1-.5 2.1L8.1 10.2a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .4 2 .7 3.1.8a2 2 0 0 1 1.4 1.7Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.01L2 22l5.15-1.35A9.96 9.96 0 1 0 12.04 2Zm0 18.18a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.06.8.82-2.98-.2-.31a8.2 8.2 0 1 1 6.92 3.81Zm4.5-6.14c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.56.12-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.1-.51.11-.11.25-.29.37-.44.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.14.17 1.57.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.7v8h3.3Z" />
    </svg>
  );
}

function YouTubeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
      <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7C.5 8.9.5 12 .5 12s0 3.1.5 5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17c.5-1.9.5-5 .5-5s0-3.1-.5-5ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export default function Home() {
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const productRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const socialRef = useRef<HTMLElement>(null);

  // Load products supplied by the admin product API.
  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        const response = await fetch("/api/products", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Could not load products");
        }

        const data: unknown = await response.json();

        let productList: Product[] = [];

        if (Array.isArray(data)) {
          productList = data as Product[];
        } else if (
          data &&
          typeof data === "object" &&
          "products" in data &&
          Array.isArray(data.products)
        ) {
          productList = data.products as Product[];
        }

        if (isMounted) {
          setProducts(
            productList.filter(
              (product) =>
                product &&
                product.id !== undefined &&
                typeof product.name === "string" &&
                Number.isFinite(Number(product.price))
            )
          );
        }
      } catch (error) {
        console.error("Product loading error:", error);

        if (isMounted) {
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setProductsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter products by selected category and search text.
  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Scroll to the selected section.
  const scrollToSection = (section: string) => {
    setShowCategories(false);

    if (section === "contact") {
      contactRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveButton("Contact us");
    }

    if (section === "social") {
      socialRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveButton("Social media");
    }
  };

  // Select a category and scroll to products.
  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    setShowCategories(false);
    setActiveButton("Category");

    productRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Submit product search.
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };

  // Navigation button style.
  const buttonStyle = (name: string) =>
    `rounded-full border border-black transition-colors duration-200 ${
      activeButton === name
        ? "bg-white text-black"
        : "bg-black text-white hover:bg-gray-800"
    }`;

  return (
    <main className="min-h-screen w-full bg-[#d9d9d9] p-0">
      <div className="mx-auto min-h-screen w-full overflow-hidden bg-transparent pb-12 shadow-sm">

        {/* TOP DECORATIVE STRIP */}
        <div className="h-16 overflow-hidden bg-[#f3dfc0] sm:h-14">
          <img
            src="/ss-handicrafts-logo.jpg"
            alt="SS Handicrafts"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* HEADER */}
        <header className="mx-2 mt-2 flex w-auto flex-nowrap items-center gap-1.5 rounded-xl bg-white px-2 py-3 sm:min-h-[115px] sm:justify-between sm:gap-5 sm:px-7 sm:py-2">

          <a href="/" aria-label="Go to homepage" className="shrink-0">
            <img
              src="/ss-handicrafts-logo.jpg"
              alt="SS Handicrafts logo"
              className="h-10 w-10 object-contain sm:h-20 sm:w-20"
            />
          </a>

          {/* SEARCH BAR */}
          <form
            onSubmit={handleSearch}
            role="search"
            className="flex h-9 min-w-0 flex-1 items-center rounded-full border border-black px-2 sm:mx-6 sm:h-12 sm:px-4"
          >
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="ml-1 w-full min-w-0 bg-transparent text-xs outline-none sm:ml-3 sm:text-sm"
            />

            <button
              type="submit"
              aria-label="Submit product search"
              className="flex shrink-0 items-center justify-center rounded-full p-1 transition-colors hover:bg-gray-100"
            >
              <SearchIcon />
            </button>
          </form>

          {/* HEADER ACTIONS */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-4">
            <a
              href="/admin"
              className="whitespace-nowrap rounded-full border border-black bg-black px-2 py-1.5 text-[10px] text-white transition-colors hover:bg-white hover:text-black sm:px-3 sm:py-2 sm:text-xs"
            >
              Admin
            </a>

            <a
              href="/wishlist"
              aria-label="Open wishlist"
              title="Wishlist"
              className="flex items-center justify-center rounded-full border border-black bg-black p-1.5 text-white transition-colors hover:bg-white hover:text-black sm:p-2"
            >
              <HeartIcon />
            </a>

            <a
              href="/cart"
              aria-label="Open cart"
              title="Cart"
              className="flex items-center justify-center rounded-full border border-black bg-black p-1.5 text-white transition-colors hover:bg-white hover:text-black sm:p-2"
            >
              <CartIcon />
            </a>
          </div>
        </header>

        {/* HERO BANNER */}
        <section className="mx-2 mt-2 h-[150px] overflow-hidden rounded-xl sm:h-[220px]">
          <img
            src="/green-banner.jpg"
            alt="Green promotional banner"
            className="h-full w-full object-cover"
          />
        </section>

        {/* NAVIGATION */}
        <nav className="relative z-20 mx-2 mt-2 flex min-h-[70px] flex-nowrap items-center justify-center gap-2 rounded-xl bg-white px-2 py-4 sm:gap-20 sm:px-3">

          {/* CATEGORY DROPDOWN */}
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() => {
                setShowCategories((isOpen) => !isOpen);
                setActiveButton("Category");
              }}
              aria-expanded={showCategories}
              aria-pressed={activeButton === "Category"}
              aria-haspopup="true"
              className={`${buttonStyle("Category")} flex w-full items-center justify-center gap-1 whitespace-nowrap px-1.5 py-2 text-[11px] sm:min-w-[145px] sm:gap-3 sm:px-6 sm:text-sm`}
            >
              Category

              <svg
                className={`h-3 w-3 shrink-0 transition-transform duration-200 sm:h-4 sm:w-4 ${
                  showCategories ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {showCategories && (
              <div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] overflow-hidden rounded-lg border border-gray-200 bg-white py-2 shadow-lg">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => selectCategory(category)}
                    className="block w-full px-4 py-3 text-left text-sm text-black transition-colors hover:bg-gray-100"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            aria-pressed={activeButton === "Contact us"}
            className={`${buttonStyle("Contact us")} min-w-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] sm:min-w-[115px] sm:flex-none sm:px-6 sm:text-sm`}
          >
            Contact us
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("social")}
            aria-pressed={activeButton === "Social media"}
            className={`${buttonStyle("Social media")} min-w-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] sm:min-w-[115px] sm:flex-none sm:px-6 sm:text-sm`}
          >
            Social media
          </button>
        </nav>

        {/* PRODUCTS SECTION */}
        <section
          ref={productRef}
          id="products"
          className="mx-2 mt-2 min-h-[260px] scroll-mt-5 rounded-xl bg-white px-3 py-8 sm:px-5 sm:py-11"
        >
          {selectedCategory && (
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-gray-700">
                {selectedCategory}
              </p>

              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="rounded-full border border-black px-3 py-1 text-xs transition hover:bg-black hover:text-white"
              >
                Clear category
              </button>
            </div>
          )}

          {productsLoading ? (
            <div className="flex min-h-[180px] items-center justify-center">
              <p className="text-sm text-gray-500">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center px-4 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl border-2 border-gray-400 text-gray-500">
                <svg
                  viewBox="0 0 24 24"
                  className="h-9 w-9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 8V6a6 6 0 0 1 12 0v2" />
                  <path d="M4 8h16l1 13H3L4 8Z" />
                </svg>
              </div>

              <h2 className="text-lg font-bold text-black sm:text-xl">
                Products will be updated soon
              </h2>

              <p className="mt-2 max-w-md text-xs leading-5 text-gray-500 sm:text-sm">
                We are getting our beautiful collection ready for you.
                <br />
                Please check back soon!
              </p>
            </div>
          ) : visibleProducts.length === 0 ? (
            <p className="py-16 text-center text-sm text-gray-500">
              No products found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-5 lg:grid-cols-4">
              {visibleProducts.map((product) => {
                const productLink = `/products/${encodeURIComponent(
                  String(product.id)
                )}`;
                const productImage = product.image_url || product.image;

                return (
                  <a
                    key={product.id}
                    href={productLink}
                    aria-label={`View ${product.name}`}
                    className="block min-w-0 rounded-md border border-[#dedede] bg-white p-2 transition-colors hover:border-gray-500 sm:p-3"
                  >
                    {/* PRODUCT IMAGE */}
                    <div className="aspect-square w-full overflow-hidden rounded-sm bg-[#f1f1f1]">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                          Image unavailable
                        </div>
                      )}
                    </div>

                    {/* PRODUCT NAME */}
                    <h2 className="mt-2 truncate text-[11px] font-medium text-black sm:text-sm">
                      {product.name}
                    </h2>

                    {/* PRODUCT PRICE */}
                    <p className="mt-1 text-[10px] font-semibold text-black sm:text-xs">
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </p>
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {/* CONTACT US SECTION */}
        <section
          ref={contactRef}
          className="mx-2 mt-2 scroll-mt-5 rounded-xl bg-white px-5 py-8 text-center sm:px-10 sm:py-14"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
            Contact Us
          </p>

          <h2 className="mt-3 text-2xl font-bold text-black sm:text-4xl">
            We're Here to Help!
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
            Have questions about our handicrafts?
            Please feel free to contact us. We're happy to help!
          </p>

          <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-3 text-left sm:mt-10 sm:grid-cols-3 sm:gap-5">
            {/* PHONE 1 */}
            <a
              href="tel:+917871032402"
              className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-black sm:flex-col sm:items-start sm:p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <PhoneIcon />
              </div>

              <div>
                <p className="text-sm font-semibold text-black">
                  Phone Number 1
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  +91 78710 32402
                </p>
              </div>
            </a>

            {/* PHONE 2 */}
            <a
              href="tel:+918973019028"
              className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-black sm:flex-col sm:items-start sm:p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <PhoneIcon />
              </div>

              <div>
                <p className="text-sm font-semibold text-black">
                  Phone Number 2
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  +91 89730 19028
                </p>
              </div>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:sshandicrafts305@gmail.com"
              className="flex min-w-0 items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-black sm:flex-col sm:items-start sm:p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <MailIcon />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-black">
                  Email Address
                </p>
                <p className="mt-1 break-all text-sm text-gray-500">
                  sshandicrafts305@gmail.com
                </p>
              </div>
            </a>
          </div>

          {/* WHATSAPP BUTTON */}
          <div className="mt-7 sm:mt-10">
            <a
              href="https://wa.me/917871032402"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-black bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black sm:w-auto sm:px-8 sm:py-4"
            >
              <WhatsAppIcon />
              Chat with us on WhatsApp ↗
            </a>
          </div>
        </section>

        {/* SOCIAL MEDIA SECTION */}
        <section
          ref={socialRef}
          className="mx-2 mt-2 scroll-mt-5 rounded-xl bg-white px-5 py-7 text-center sm:px-10 sm:py-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
            Stay Connected
          </p>

          <h2 className="mt-3 text-2xl font-bold text-black sm:text-3xl">
            Follow SS Handicrafts
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
            Follow us on social media to discover our latest collections,
            products and updates.
          </p>

          {/* MOBILE SOCIAL MEDIA ICONS */}
          <div className="mx-auto mt-6 flex w-fit items-center justify-center gap-4 sm:hidden">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-300 bg-gray-100 text-pink-600 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:border-pink-300 hover:bg-white hover:shadow-lg focus-visible:-translate-y-2 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <InstagramLogo />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-300 bg-gray-100 text-blue-600 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:border-blue-300 hover:bg-white hover:shadow-lg focus-visible:-translate-y-2 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <FacebookLogo />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-300 bg-gray-100 text-red-600 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:border-red-300 hover:bg-white hover:shadow-lg focus-visible:-translate-y-2 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <YouTubeLogo />
            </a>
          </div>

          {/* DESKTOP SOCIAL MEDIA CARDS */}
          <div className="mx-auto mt-10 hidden max-w-3xl grid-cols-3 gap-5 sm:grid">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 px-5 py-8 transition hover:-translate-y-1 hover:border-gray-400 hover:shadow-lg"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white">
                <InstagramLogo />
              </div>

              <div>
                <h3 className="font-bold text-black">Instagram</h3>
                <p className="mt-2 text-xs text-gray-500">
                  Follow our Instagram page
                </p>
              </div>

              <span className="text-sm font-semibold text-black group-hover:underline">
                Visit Profile ↗
              </span>
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 px-5 py-8 transition hover:-translate-y-1 hover:border-gray-400 hover:shadow-lg"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1877F2] text-white">
                <FacebookLogo />
              </div>

              <div>
                <h3 className="font-bold text-black">Facebook</h3>
                <p className="mt-2 text-xs text-gray-500">
                  Connect with us on Facebook
                </p>
              </div>

              <span className="text-sm font-semibold text-black group-hover:underline">
                Visit Page ↗
              </span>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 px-5 py-8 transition hover:-translate-y-1 hover:border-gray-400 hover:shadow-lg"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF0000] text-white">
                <YouTubeLogo />
              </div>

              <div>
                <h3 className="font-bold text-black">YouTube</h3>
                <p className="mt-2 text-xs text-gray-500">
                  Watch our latest videos
                </p>
              </div>

              <span className="text-sm font-semibold text-black group-hover:underline">
                Visit Channel ↗
              </span>
            </a>
          </div>
        </section>

        {/* COPYRIGHT FOOTER */}
        <footer className="mx-2 mt-2 rounded-xl bg-white px-5 py-6 text-center">
          <img
            src="/ss-handicrafts-logo.jpg"
            alt="SS Handicrafts"
            className="mx-auto h-16 w-16 object-contain"
          />

          <p className="mt-3 text-xs text-gray-500">
            © {new Date().getFullYear()} SS Handicrafts. All Rights Reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}