export default function About() {
  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-6">About BitLinks</h1>
      <p className="text-gray-700 max-w-2xl text-center leading-relaxed">
        BitLinks is a fast and simple URL shortener that helps you convert long, 
        complex links into short, shareable ones. Whether you’re a developer, 
        marketer, or everyday user, BitLinks makes link management effortless.
      </p>

      <div className="mt-6 text-gray-600 text-center">
        <p>✨ Built with ❤️ using Next.js and Tailwind CSS</p>
        <p>🚀 Secure, reliable, and developer-friendly.</p>
      </div>
    </div>
  );
}
