export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm lg:flex">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            LinkedIn AI Post Manager
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Manage your LinkedIn posts with AI-powered content generation
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Go to Dashboard
            </a>
            <a
              href="/api/health"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Health Check
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}