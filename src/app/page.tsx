export default function HomePage() {
  return (
    <section className="text-center space-y-8">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Welcome to the <span className="text-blue-600">Digital Realm</span> of{" "}
        <span className="text-gray-900">Intazar Khan</span>
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Crafting avant-garde solutions with relentless precision, orchestrating
        innovation that transcends conventional boundaries and ignites
        transformative growth.
      </p>

      <div className="flex justify-center">
        <img
          src="/khan.jpg" // ✅ apni image ka naam yahan replace karein
          alt="Corporate vision"
          className="rounded-2x3 shadow-2x3 border-3 border-blue-200 hover:scale-105 transition-transform duration-150"
        />
      </div>

      <p className="text-md text-gray-600 italic">
        ✨ Empowering enterprises with visionary architectures & resilient digital
        ecosystems.
      </p>
    </section>
  );
}
