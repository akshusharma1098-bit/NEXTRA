export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto py-6 space-y-6">
      <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">About NEXTRA</h1>
        <p className="text-lg text-cyan font-semibold">
          &ldquo;Make public transportation more predictable, comfortable and intelligent.&rdquo;
        </p>
        <p className="text-gray-600 leading-relaxed">
          NEXTRA is an AI-powered smart mobility platform designed to help daily commuters avoid overcrowded buses,
          discover faster routes, and reserve seats seamlessly.
        </p>
        <h2 className="text-xl font-bold text-gray-900 pt-2">Future Vision & Scalability</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>Government transport & GTFS-RT API integration</li>
          <li>Live GPS bus tracking & real-time traffic feeds</li>
          <li>Python ML / FastAPI crowd prediction models</li>
          <li>Native Android & iOS apps (NEXTRA Mobile)</li>
        </ul>
      </div>
    </section>
  );
}
