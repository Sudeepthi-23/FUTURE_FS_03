import { motion } from "framer-motion";
import { FaCoffee } from "react-icons/fa";

function App() {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 md:px-16 py-6 border-b border-gray-800 sticky top-0 bg-black z-50">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-bold text-orange-400 flex items-center gap-3"
        >

          <FaCoffee />

          Deepu's Café

        </motion.h1>

        <div className="hidden md:flex gap-8 text-lg">

          <a href="#home" className="hover:text-orange-400 transition">
            Home
          </a>

          <a href="#about" className="hover:text-orange-400 transition">
            About
          </a>

          <a href="#menu" className="hover:text-orange-400 transition">
            Menu
          </a>

          <a href="#gallery" className="hover:text-orange-400 transition">
            Gallery
          </a>

          <a href="#contact" className="hover:text-orange-400 transition">
            Contact
          </a>

        </div>

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black to-gray-900"
      >

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-extrabold leading-tight"
        >

          Welcome to

          <span className="block text-orange-400 mt-4">
            Deepu's Café
          </span>

        </motion.h1>

        <p className="max-w-2xl mt-8 text-gray-400 text-xl leading-9">

          Experience handcrafted coffee, delicious meals,
          and a cozy atmosphere designed to make every
          visit memorable.

        </p>

        <button className="mt-10 bg-orange-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-300 transition duration-300">

          Explore Menu

        </button>

      </section>

      {/* About */}
      <section
        id="about"
        className="px-8 md:px-20 py-24 bg-gray-950"
      >

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>

            <h2 className="text-5xl font-bold text-orange-400 mb-8">
              About Our Café
            </h2>

            <p className="text-gray-400 text-lg leading-9">

              Deepu's Café is a modern café built for people
              who love quality coffee, fresh ingredients,
              and relaxing vibes.

              <br /><br />

              From handcrafted beverages to delicious meals,
              every item is prepared with care and passion.

              <br /><br />

              Whether you're working, meeting friends,
              or enjoying your evening, Deepu's Café
              gives you the perfect atmosphere.

            </p>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
              alt="Cafe"
              className="rounded-3xl shadow-2xl"
            />

          </div>

        </div>

      </section>

      {/* Menu */}
      <section
        id="menu"
        className="px-8 md:px-20 py-24"
      >

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Popular Menu
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {[
            {
              name: "Cappuccino",
              price: "₹199",
              desc: "Rich espresso with creamy milk foam."
            },
            {
              name: "Cold Coffee",
              price: "₹149",
              desc: "Refreshing chilled coffee with ice cream."
            },
            {
              name: "Cheese Burger",
              price: "₹249",
              desc: "Juicy burger with premium cheese layers."
            },
            {
              name: "Pasta Alfredo",
              price: "₹299",
              desc: "Creamy Alfredo pasta with herbs."
            },
            {
              name: "Chocolate Shake",
              price: "₹179",
              desc: "Thick chocolate shake topped with cream."
            },
            {
              name: "Veg Pizza",
              price: "₹349",
              desc: "Fresh veggie pizza with mozzarella cheese."
            }
          ].map((item) => (

            <motion.div
              key={item.name}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8 transition duration-300"
            >

              <h3 className="text-3xl font-bold text-orange-400 mb-4">
                {item.name}
              </h3>

              <p className="text-gray-400 leading-8">
                {item.desc}
              </p>

              <p className="mt-6 text-2xl font-bold">
                {item.price}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="px-8 md:px-20 py-24 bg-gray-950"
      >

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Café Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
            "https://images.unsplash.com/photo-1511920170033-f8396924c348",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814"
          ].map((image, index) => (

            <motion.img
              key={index}
              src={image}
              alt="Cafe"
              whileHover={{ scale: 1.05 }}
              className="rounded-3xl h-80 w-full object-cover transition duration-300"
            />

          ))}

        </div>

      </section>

      {/* Testimonials */}
      <section className="px-8 md:px-20 py-24">

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {[
            {
              name: "Rahul",
              review: "Amazing ambiance and best coffee in town!"
            },
            {
              name: "Sneha",
              review: "Loved the food quality and service."
            },
            {
              name: "Kiran",
              review: "Perfect place for meetings and hangouts."
            }
          ].map((customer) => (

            <div
              key={customer.name}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
            >

              <h3 className="text-2xl font-bold text-orange-400 mb-4">
                {customer.name}
              </h3>

              <p className="text-gray-400 leading-8">
                "{customer.review}"
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Opening Hours */}
      <section className="px-8 md:px-20 py-24">

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Opening Hours
        </h2>

        <div className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-10 text-center space-y-5">

          <p className="text-xl text-gray-300">
            Monday - Friday : 8:00 AM - 10:00 PM
          </p>

          <p className="text-xl text-gray-300">
            Saturday : 9:00 AM - 11:00 PM
          </p>

          <p className="text-xl text-gray-300">
            Sunday : 9:00 AM - 9:00 PM
          </p>

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-8 md:px-20 py-24 bg-gray-950"
      >

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Contact Us
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-5 rounded-2xl bg-black border border-gray-700"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-5 rounded-2xl bg-black border border-gray-700"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-5 rounded-2xl bg-black border border-gray-700"
          ></textarea>

          <button className="w-full bg-orange-400 text-black py-4 rounded-2xl font-bold text-lg hover:bg-orange-300 transition">

            Send Message

          </button>

        </div>

      </section>

      {/* Map */}
      <section className="py-20">

        <h2 className="text-5xl font-bold text-center text-orange-400 mb-16">
          Find Us
        </h2>

        <div className="max-w-6xl mx-auto px-8">

          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.325973656593!2d78.4867!3d17.4326"
            className="w-full h-[400px] rounded-3xl border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800">

        <h2 className="text-2xl font-bold text-orange-400">
          Deepu's Café
        </h2>

        <p className="text-gray-500 mt-4">
          Crafted with passion ☕
        </p>

      </footer>

    </div>
  );
}

export default App;