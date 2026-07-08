import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <header className="bg-blue-700 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-4">

            <Image
              src="/logo/logo-gasy.png"
              alt="GASY Motor Life"
              width={70}
              height={70}
            />

            <div>
              <h1 className="text-3xl font-bold text-white">
                GASY MOTOR LIFE
              </h1>

              <p className="text-blue-100">
                Khởi động cuộc sống xanh
              </p>
            </div>

          </div>

          <div className="text-right text-white">

            <p>Hotline</p>

            <h2 className="text-2xl font-bold">
              0986 433 462
            </h2>

          </div>

        </div>
      </header>

      <section className="max-w-7xl mx-auto py-24 text-center">

        <h2 className="text-6xl font-bold text-blue-700">
          HỆ THỐNG XE MÁY ĐIỆN GASY
        </h2>

        <p className="mt-6 text-2xl text-gray-700">
          Đại lý chính hãng TAILG Việt Nam
        </p>

        <p className="mt-3 text-lg text-gray-500">
          📍 107 Nguyễn Hữu Thọ
        </p>

        <div className="mt-10 flex justify-center gap-6">

          <a
            href="tel:0986433462"
            className="rounded-xl bg-blue-700 px-8 py-4 text-lg font-bold text-white hover:bg-blue-800"
          >
            📞 Gọi ngay
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61580760531765"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border-2 border-blue-700 px-8 py-4 text-lg font-bold text-blue-700 hover:bg-blue-700 hover:text-white"
          >
            Facebook
          </a>

        </div>

      </section>

    </main>
  );
}