export default function Footer() {
  return (
    <footer className="bg-black border-t border-blue-800/50 mt-12">
      <div className="container mx-auto px-6 py-6 text-center text-gray-400">
        <p>HD-Stream is a Free Movies streaming site with zero ads. We let you watch movies online without having to register or paying, with over 10000 movies and TV-Series.</p>
        <p>HD-Stream does not store any files on our server, we only linked to the media which is hosted on 3rd party services</p>
        <p className="mb-2">© {new Date().getFullYear()} </p>
      </div>
    </footer>
  );
}
