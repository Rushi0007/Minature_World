"use client";
import { useState } from "react";

const bestSelling = [
  {
    name: "Mini Library",
    price: "₹499",
    description:
      "A calming handmade miniature bookshelf scene perfect for desks, reading corners and aesthetic decor lovers.",
    images: [
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
    ],
  },
  {
    name: "Mini Zen Garden",
    price: "₹399",
    description:
      "Tiny zen sand garden designed to reduce stress and anxiety while adding peaceful decor to your workspace.",
    images: [
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800",
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    ],
  },
  {
    name: "Mini Cafe Scene",
    price: "₹599",
    description:
      "A cozy handmade miniature cafe scene with warm aesthetic lighting and relaxing atmosphere.",
    images: [
      "https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=800",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
    ],
  },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <main className="font-[Inter] w-full min-h-screen bg-gradient-to-br from-[#d3e5f4] via-[#fed8e8] to-[#cdf6dc] text-gray-700">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-white/40 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 md:px-6 py-1 md:py-2">
          {/* LOGO + TITLE */}
          <div className="flex items-center gap-3">
            <img
              src="/logo_miniature_world.png"
              className="w-8 h-8 md:w-10 md:h-10 object-contain"
            />
            <h1 className="font-[Playfair_Display] text-lg md:text-xl tracking-wide">
              Miniature World
            </h1>
          </div>

          {/* NAV LINKS */}
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#products">Products</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 px-4 md:px-6 pt-24 md:pt-32 pb-16 md:pb-24 items-center">
        <div className="text-center md:text-left">
          <h1 className="font-[Playfair_Display] text-[40px] md:text-5xl leading-tight mb-6">
            Tiny Worlds <br /> Full of Magic
          </h1>

          <p className="text-gray-600 mb-8 text-base md:text-lg max-w-md mx-auto md:mx-0">
            Handmade miniature libraries, tiny cafes and calming desk decor
            designed to create peaceful little worlds.
          </p>

          <div className="flex gap-4 flex-wrap justify-center md:justify-start">
            <button className="px-6 py-3 rounded-full bg-white border">
              Shop Now
            </button>

            <button
              className="flex items-center gap-2 px-6 py-3 rounded-full 
  bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 
  text-white font-medium hover:scale-105 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2C4.57 2 2 4.57 2 7.75v8.5C2 19.43 4.57 22 7.75 22h8.5C19.43 22 22 19.43 22 16.25v-8.5C22 4.57 19.43 2 16.25 2h-8.5zm0 1.5h8.5c2.35 0 4.25 1.9 4.25 4.25v8.5c0 2.35-1.9 4.25-4.25 4.25h-8.5c-2.35 0-4.25-1.9-4.25-4.25v-8.5C3.5 5.4 5.4 3.5 7.75 3.5zm8.75 2a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5A3.5 3.5 0 1112 16a3.5 3.5 0 010-7.5z" />
              </svg>
              Follow on Instagram
            </button>
          </div>
        </div>
        <div>
          <img
            src="https://imgs.search.brave.com/GS-cNoMcS8E63wBfzK9XZFq1DW47FbMa0WRfC9M1heI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWct/dmEubXlzaG9wbGlu/ZS5jb20vaW1hZ2Uv/c3RvcmUvMTY2NjEx/MjA1MjQ5My85LTE5/LmpwZWc_dz0xMDAw/Jmg9MTAwMA"
            className="rounded-[30px] md:rounded-[40px] shadow-lg w-full h-[280px] md:h-[420px] object-cover"
          />
        </div>
      </section>

      {/* ABOUT */}
      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-28 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=800"
            className="rounded-[30px] md:rounded-[40px] h-[260px] md:h-[420px] object-cover w-full shadow-lg"
          />

          {/* small sticker */}
          <div className="absolute -top-4 -right-4 bg-pink-200 text-xs px-3 py-1 rounded-full shadow">
            handmade ✨
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="font-[Playfair_Display] text-3xl md:text-4xl mb-6">
            About Miniature World
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Miniature World creates tiny handmade scenes inspired by cozy
            libraries, peaceful cafés and calming desk spaces. Each miniature is
            crafted to add beauty and imagination to everyday environments.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            These small worlds are designed to bring a little calm, creativity
            and aesthetic charm to your workspace, study table or home decor.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <span className="bg-white/70 px-4 py-1 rounded-full text-sm shadow">
              handmade
            </span>

            <span className="bg-white/70 px-4 py-1 rounded-full text-sm shadow">
              aesthetic decor
            </span>

            <span className="bg-white/70 px-4 py-1 rounded-full text-sm shadow">
              calming miniatures
            </span>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="scroll-mt-28 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20"
      >
        <h2 className="font-[Playfair_Display] text-3xl md:text-4xl text-center mb-12 md:mb-16">
          Best Selling
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
          {bestSelling.map((item, index) => (
            <div
              key={index}
              className="group bg-white/60 backdrop-blur rounded-3xl overflow-hidden hover:scale-105 transition"
            >
              <img
                src={item.images[0]}
                className="w-full h-52 md:h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg mb-1">{item.name}</h3>

                <p className="text-gray-500 mb-3">{item.price}</p>

                <button
                  onClick={() => {
                    setSelectedProduct(item);
                    setActiveImage(0);
                  }}
                  className="text-sm px-4 py-2 border rounded-full hover:bg-gray-100"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-28 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20"
      >
        <h2 className="font-[Playfair_Display] text-3xl md:text-4xl text-center mb-12 md:mb-16">
          Gallery
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <img
            className="rounded-2xl object-cover h-40 md:h-48 w-full"
            src="https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=800"
          />

          <img
            className="rounded-2xl object-cover h-40 md:h-48 w-full"
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800"
          />

          <img
            className="rounded-2xl object-cover h-40 md:h-48 w-full"
            src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800"
          />

          <img
            className="rounded-2xl object-cover h-40 md:h-48 w-full"
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800"
          />
        </div>
      </section>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-3xl max-w-5xl w-full grid md:grid-cols-2 overflow-y-auto max-h-[90vh] relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-lg"
            >
              ✕
            </button>

            <div className="p-6">
              <img
                src={selectedProduct.images[activeImage]}
                className="rounded-2xl h-[240px] md:h-[320px] w-full object-cover"
              />

              <div className="flex gap-3 mt-4 flex-wrap">
                {selectedProduct.images.map((img, i) => (
                  <img
                    key={i}
                    onClick={() => setActiveImage(i)}
                    src={img}
                    className={`h-14 w-14 md:h-16 md:w-16 rounded-lg object-cover cursor-pointer border ${
                      activeImage === i ? "border-black" : "border-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="p-6 md:p-10 flex flex-col justify-center">
              <h2 className="font-[Playfair_Display] text-2xl md:text-3xl mb-4">
                {selectedProduct.name}
              </h2>

              <p className="text-xl md:text-2xl mb-4">
                {selectedProduct.price}
              </p>

              <p className="text-gray-600 leading-relaxed mb-6">
                {selectedProduct.description}
              </p>

              <button className="bg-pink-200 px-6 py-3 rounded-full w-fit">
                Order on Instagram
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-28 text-center py-20 md:py-24">
        <h2 className="font-[Playfair_Display] text-3xl md:text-4xl mb-4">
          Custom Orders
        </h2>

        <p className="text-gray-600 mb-8">
          Want a custom miniature scene or anxiety library?
        </p>

        <button className="px-8 py-3 rounded-full bg-white border hover:scale-105 transition">
          Send Message
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/40 py-10 text-center">
        <div className="flex justify-center gap-8 mb-6 text-sm flex-wrap">
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Pinterest</a>
          <a href="#">Shop</a>
        </div>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Miniature World — Handmade with Love
        </p>
      </footer>
    </main>
  );
}
