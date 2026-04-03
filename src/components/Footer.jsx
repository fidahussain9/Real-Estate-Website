export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 text-center border-t border-gray-800">
      <p>&copy; {new Date().getFullYear()} LuxeEstate. All rights reserved.</p>
    </footer>
  );
}