export default function Contact() {
  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-6">Contact Us</h1>
      <p className="text-gray-700 max-w-2xl text-center mb-6">
        Have questions, feedback, or want to collaborate? 
        We'd love to hear from you! Reach out to us through any of the methods below.
      </p>

      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md text-center">
        <p className="text-gray-800 mb-2">
          📧 Email: <a href="mailto:support@bitlinks.com" className="text-purple-700 font-semibold">support@bitlinks.com</a>
        </p>
        <p className="text-gray-800 mb-2">
          🌐 Website: <a href="/" className="text-purple-700 font-semibold">bitlinks.com</a>
        </p>
        <p className="text-gray-800">
          🐙 GitHub: <a href="https://github.com/yourusername/bitlinks" target="_blank" className="text-purple-700 font-semibold">github.com/yourusername/bitlinks</a>
        </p>
      </div>
    </div>
  );
}
