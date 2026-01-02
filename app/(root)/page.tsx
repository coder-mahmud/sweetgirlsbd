import Image from "next/image";

export default function Home() {
  return (
    <section className="py-14">
      <div className="container">

        <div className="mb-8">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-32 h-32 mx-auto"
          />
        </div>

        <div className="flex flex-col items-center">

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-4 text-center">
            Coming Soon
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-xl text-center mb-8">
            We&apos;re working hard to bring you something amazing! Please check back later!
          </p>

          <div className="mt-12 text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} sweetgirlsbd.com . All rights reserved.
          </div>
        </div>

      </div>
    </section>
  );
}
