"use client";

export default function AdminPage() {

  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold">
        Admin Dashboard
      </h1>

      <p className="mt-4 text-gray-400 text-xl">
        Manage books, services, gallery and testimonials.
      </p>

      {/* FEATURED BOOKS */}
      <div className="bg-[#1a1a1a] p-10 rounded-3xl mt-16">

        <h2 className="text-3xl font-bold">
          Featured Books
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <input
            type="text"
            placeholder="Book Name"
            className="px-5 py-4 rounded-xl text-black"
          />

          <textarea
            placeholder="Book Description"
            rows={4}
            className="px-5 py-4 rounded-xl text-black"
          ></textarea>

          <input
            type="file"
            className="bg-white text-black rounded-xl p-4"
          />

          <button className="bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-xl font-semibold">
            Add Book
          </button>

        </div>

      </div>

      {/* SERVICES */}
      <div className="bg-[#1a1a1a] p-10 rounded-3xl mt-10">

        <h2 className="text-3xl font-bold">
          Services Section
        </h2>

        <div className="grid gap-6 mt-8">

          <input
            type="text"
            placeholder="Service Name"
            className="px-5 py-4 rounded-xl text-black"
          />

          <textarea
            placeholder="Service Description"
            rows={4}
            className="px-5 py-4 rounded-xl text-black"
          ></textarea>

          <button className="bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-xl font-semibold">
            Add Service
          </button>

        </div>

      </div>

      {/* GALLERY */}
      <div className="bg-[#1a1a1a] p-10 rounded-3xl mt-10">

        <h2 className="text-3xl font-bold">
          Gallery Images
        </h2>

        <div className="grid gap-6 mt-8">

          <input
            type="file"
            className="bg-white text-black rounded-xl p-4"
          />

          <button className="bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-xl font-semibold">
            Upload Image
          </button>

        </div>

      </div>

      {/* TESTIMONIALS */}
      <div className="bg-[#1a1a1a] p-10 rounded-3xl mt-10">

        <h2 className="text-3xl font-bold">
          Testimonials
        </h2>

        <div className="grid gap-6 mt-8">

          <input
            type="text"
            placeholder="Person Name"
            className="px-5 py-4 rounded-xl text-black"
          />

          <textarea
            placeholder="Testimonial"
            rows={4}
            className="px-5 py-4 rounded-xl text-black"
          ></textarea>

          <button className="bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-xl font-semibold">
            Add Testimonial
          </button>

        </div>

      </div>

    </main>
  );
}