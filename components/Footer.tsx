export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h4 className="font-semibold">NeuroTech</h4>
          <p className="text-sm text-gray-500">Made by Nika • Built with Next.js & Tailwind</p>
        </div>

        <div className="text-sm text-gray-500">© {new Date().getFullYear()} NeuroTech. All rights reserved.</div>
      </div>
    </footer>
  );
}
