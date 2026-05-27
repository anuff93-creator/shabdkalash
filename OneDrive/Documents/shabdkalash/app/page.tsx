export default function Home() {
  return (
    <main className="bg-[#f8f5f0] text-black">

      {/* NAVBAR */}
      {/* NAVBAR */}
<nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md text-white px-8 py-5 flex justify-between items-center">

  {/* LOGO */}
  <h1 className="text-2xl font-bold tracking-wide">
    Shabd Kalash
  </h1>

  {/* MENU */}
  <ul className="hidden md:flex gap-10 text-lg font-medium">

    <li className="hover:text-orange-400 transition cursor-pointer">
      Home
    </li>

    <li className="hover:text-orange-400 transition cursor-pointer">
      About
    </li>

    <li className="hover:text-orange-400 transition cursor-pointer">
      Publications
    </li>

    <li className="hover:text-orange-400 transition cursor-pointer">
      E-Books
    </li>

    <li className="hover:text-orange-400 transition cursor-pointer">
      Contact
    </li>

  </ul>

  {/* SEARCH */}
  <div className="hidden md:flex items-center gap-4">

    <input
      type="text"
      placeholder="Search books..."
      className="px-5 py-2 rounded-full text-black outline-none w-64"
    />

    <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full font-semibold transition">
      Search
    </button>

  </div>

</nav>

      {/* HERO SECTION */}
      <section
        className="h-[75vh] flex flex-col justify-center items-center text-center px-6 text-white relative overflow-hidden"
        style={{
          backgroundImage: "url('/images/hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* CONTENT */}
        <div className="relative z-10 mt-20">

          <p className="uppercase tracking-[8px] text-orange-300 mb-6">
            Premium Publication House
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-2xl">
            Shabd Kalash
          </h1>

          <h2 className="text-2xl md:text-4xl mt-2 font-light">
            Publication
          </h2>

          <p className="max-w-4xl mt-8 text-lg md:text-xl text-gray-200 leading-9">
            Literature • Educational Books • School & Coaching Materials •
            Academic Content • Creative Publishing
          </p>

          <div className="mt-10 flex gap-6 flex-wrap justify-center">

            <button className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 transition text-lg font-semibold shadow-2xl">
              Explore Books
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition text-lg">
              Contact Us
            </button>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 bg-[#f8f5f0]">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-orange-500 font-semibold tracking-[4px] uppercase">
              About Company
            </p>

            <h2 className="text-5xl font-bold mt-4 leading-tight">
              Modern Publishing
              <br />
              For Every Category
            </h2>

          </div>

          <div>

            <p className="text-xl leading-10 text-gray-700">
              Shabd Kalash Publication ek modern publishing company hai
              jo literature books, educational books, school & coaching
              materials, notebooks, academic content aur premium printing
              solutions par kaam karti hai.
            </p>

          </div>

        </div>

      </section>

      {/* FEATURED PUBLICATIONS */}
      <section className="py-24 px-6 bg-white">

        <div className="text-center">

          <p className="text-orange-500 uppercase tracking-[5px] font-semibold">
            Featured Publications
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Publishing Across Every Category
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-xl text-gray-600 leading-9">
            From literature and educational books to coaching materials,
            notebooks, academic resources and premium publishing solutions.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-20">

          {/* CARD 1 */}
          <div className="bg-[#fff7ef] rounded-[35px] overflow-hidden shadow-xl hover:-translate-y-3 transition duration-300">

            <div className="h-56 bg-gradient-to-br from-orange-400 to-red-500"></div>

            <div className="p-10">

              <p className="text-orange-500 font-semibold uppercase tracking-[3px]">
                Literature
              </p>

              <h3 className="text-3xl font-bold mt-4">
                Creative & Literary Books
              </h3>

              <p className="mt-6 text-gray-700 leading-8">
                Poetry collections, novels, motivational books and modern literary publications.
              </p>

            </div>

          </div>

          {/* CARD 2 */}
          <div className="bg-[#fff7ef] rounded-[35px] overflow-hidden shadow-xl hover:-translate-y-3 transition duration-300">

            <div className="h-56 bg-gradient-to-br from-black to-gray-700"></div>

            <div className="p-10">

              <p className="text-orange-500 font-semibold uppercase tracking-[3px]">
                Education
              </p>

              <h3 className="text-3xl font-bold mt-4">
                School & Coaching Material
              </h3>

              <p className="mt-6 text-gray-700 leading-8">
                Educational books, notes, practice papers and coaching institute publications.
              </p>

            </div>

          </div>

          {/* CARD 3 */}
          <div className="bg-[#fff7ef] rounded-[35px] overflow-hidden shadow-xl hover:-translate-y-3 transition duration-300">

            <div className="h-56 bg-gradient-to-br from-yellow-400 to-orange-500"></div>

            <div className="p-10">

              <p className="text-orange-500 font-semibold uppercase tracking-[3px]">
                Printing
              </p>

              <h3 className="text-3xl font-bold mt-4">
                Premium Printing Solutions
              </h3>

              <p className="mt-6 text-gray-700 leading-8">
                Professional book printing, notebooks, cover design and publication branding.
              </p>

            </div>

          </div>

        </div>

      </section>
      {/* SERVICES SECTION */}
<section className="py-24 px-6 bg-[#111] text-white">

  <div className="text-center">

    <p className="text-orange-400 uppercase tracking-[5px] font-semibold">
      Our Services
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Complete Publishing Solutions
    </h2>

  </div>

  <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto mt-20">

    <div className="bg-[#1b1b1b] p-10 rounded-[30px]">
      <h3 className="text-2xl font-bold">Book Publishing</h3>
      <p className="mt-4 text-gray-400 leading-8">
        Professional publishing services for all categories.
      </p>
    </div>

    <div className="bg-[#1b1b1b] p-10 rounded-[30px]">
      <h3 className="text-2xl font-bold">Book Printing</h3>
      <p className="mt-4 text-gray-400 leading-8">
        Premium quality printing for books and notebooks.
      </p>
    </div>

    <div className="bg-[#1b1b1b] p-10 rounded-[30px]">
      <h3 className="text-2xl font-bold">Cover Design</h3>
      <p className="mt-4 text-gray-400 leading-8">
        Modern and attractive cover designing solutions.
      </p>
    </div>

    <div className="bg-[#1b1b1b] p-10 rounded-[30px]">
      <h3 className="text-2xl font-bold">Coaching Material</h3>
      <p className="mt-4 text-gray-400 leading-8">
        Notes, practice papers and educational publications.
      </p>
    </div>

  </div>

</section>

{/* STATS SECTION */}
<section className="py-24 px-6 bg-white">

  <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto text-center">

    <div>
      <h2 className="text-6xl font-extrabold text-orange-500">
        500+
      </h2>
      <p className="mt-4 text-xl text-gray-600">
        Books Published
      </p>
    </div>

    <div>
      <h2 className="text-6xl font-extrabold text-orange-500">
        120+
      </h2>
      <p className="mt-4 text-xl text-gray-600">
        Authors
      </p>
    </div>

    <div>
      <h2 className="text-6xl font-extrabold text-orange-500">
        10K+
      </h2>
      <p className="mt-4 text-xl text-gray-600">
        Readers
      </p>
    </div>

    <div>
      <h2 className="text-6xl font-extrabold text-orange-500">
        50+
      </h2>
      <p className="mt-4 text-xl text-gray-600">
        Educational Projects
      </p>
    </div>

  </div>

</section>

{/* FEATURED BOOKS */}
<section className="py-24 px-6 bg-[#f8f5f0]">

  <div className="text-center">

    <p className="text-orange-500 uppercase tracking-[5px] font-semibold">
      Featured Books
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Our Popular Publications
    </h2>

  </div>

  <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto mt-20">

    <div className="bg-white rounded-[30px] overflow-hidden shadow-xl">

      <div className="h-72 bg-gradient-to-br from-orange-400 to-red-500"></div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          Modern Literature
        </h3>

        <p className="mt-3 text-gray-600">
          Poetry, stories and literary collections.
        </p>

      </div>

    </div>

    <div className="bg-white rounded-[30px] overflow-hidden shadow-xl">

      <div className="h-72 bg-gradient-to-br from-black to-gray-700"></div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          Academic Books
        </h3>

        <p className="mt-3 text-gray-600">
          Educational and academic publications.
        </p>

      </div>

    </div>

    <div className="bg-white rounded-[30px] overflow-hidden shadow-xl">

      <div className="h-72 bg-gradient-to-br from-yellow-400 to-orange-500"></div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          Coaching Notes
        </h3>

        <p className="mt-3 text-gray-600">
          Notes, test papers and practice material.
        </p>

      </div>

    </div>

    <div className="bg-white rounded-[30px] overflow-hidden shadow-xl">

      <div className="h-72 bg-gradient-to-br from-purple-500 to-pink-500"></div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          Premium Notebooks
        </h3>

        <p className="mt-3 text-gray-600">
          Modern notebooks and stationery products.
        </p>

      </div>

    </div>

  </div>

</section>

{/* GALLERY SECTION */}
<section className="py-24 px-6 bg-black text-white">

  <div className="text-center">

    <p className="text-orange-400 uppercase tracking-[5px] font-semibold">
      Gallery
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Publishing Showcase
    </h2>

  </div>

  <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto mt-20">

    <div className="h-72 rounded-[30px] bg-gradient-to-br from-orange-500 to-red-500"></div>

    <div className="h-72 rounded-[30px] bg-gradient-to-br from-gray-800 to-black"></div>

    <div className="h-72 rounded-[30px] bg-gradient-to-br from-yellow-400 to-orange-500"></div>

    <div className="h-72 rounded-[30px] bg-gradient-to-br from-purple-500 to-pink-500"></div>

  </div>

</section>
{/* TESTIMONIALS */}
<section className="py-24 px-6 bg-[#fff7ef]">

  <div className="text-center">

    <p className="text-orange-500 uppercase tracking-[5px] font-semibold">
      Testimonials
    </p>

    <h2 className="text-5xl font-bold mt-4">
      What People Say
    </h2>

  </div>

  <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-20">

    <div className="bg-white p-10 rounded-[30px] shadow-xl">
      <p className="text-gray-700 leading-8">
        “Excellent publication quality and professional service.”
      </p>

      <h3 className="mt-8 text-2xl font-bold">
        Rahul Sharma
      </h3>
    </div>

    <div className="bg-white p-10 rounded-[30px] shadow-xl">
      <p className="text-gray-700 leading-8">
        “Best coaching material printing experience.”
      </p>

      <h3 className="mt-8 text-2xl font-bold">
        Aman Verma
      </h3>
    </div>

    <div className="bg-white p-10 rounded-[30px] shadow-xl">
      <p className="text-gray-700 leading-8">
        “Premium book design and fast delivery.”
      </p>

      <h3 className="mt-8 text-2xl font-bold">
        Priya Singh
      </h3>
    </div>

  </div>

</section>
{/* CONTACT FORM */}
<section className="py-24 px-6 bg-black text-white">

  <div className="max-w-4xl mx-auto text-center">

    <p className="uppercase tracking-[5px] text-orange-400 font-semibold">
      Contact Us
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Publish With Us
    </h2>

    <div className="grid gap-6 mt-14">

      <input
        type="text"
        placeholder="Your Name"
        className="px-6 py-5 rounded-2xl text-black text-lg"
      />

      <input
        type="email"
        placeholder="Your Email"
        className="px-6 py-5 rounded-2xl text-black text-lg"
      />

      <textarea
        placeholder="Your Message"
        rows={5}
        className="px-6 py-5 rounded-2xl text-black text-lg"
      ></textarea>

      <button className="bg-orange-500 hover:bg-orange-600 transition py-5 rounded-2xl text-xl font-semibold">
        Send Message
      </button>

    </div>

  </div>

</section>
<div className="flex gap-4 mt-8 text-2xl">

  <span>📘</span>
  <span>📸</span>
  <span>▶️</span>
  <span>💬</span>

</div>

      {/* FOOTER */}
      <footer className="bg-black text-white py-20 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-14">

          {/* COMPANY */}
          <div>

            <h2 className="text-4xl font-bold">
              Shabd Kalash
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              Premium publication company for literature,
              educational books, notebooks, academic resources
              and modern printing solutions.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-2xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Home</li>
              <li>About Us</li>
              <li>Publications</li>
              <li>Contact</li>

            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-2xl font-semibold mb-6">
              संपर्क जानकारी
            </h3>

            <div className="space-y-5 text-gray-400 leading-8">

              <p>
                📍 Morena, Madhya Pradesh – 476001, India
              </p>

              <p>
                📞 +91 7693086736
              </p>

              <p>
                ✉️ kalashshabd@gmail.com
              </p>

            </div>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
          © 2026 Shabd Kalash Publication. All Rights Reserved.
        </div>

      </footer>
      {/* WHATSAPP BUTTON */}
<a
  href="https://wa.me/917693086736"
  target="_blank"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-full shadow-2xl z-50 text-lg font-semibold"
>
  WhatsApp
</a>

    </main>

  );
}