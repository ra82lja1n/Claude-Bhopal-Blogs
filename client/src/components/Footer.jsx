const Footer = () => {
  return (
    <footer className="mt-20 border-t border-stone-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h3 className="font-bold">Bhopal Blogs</h3>

          <p className="mt-1 text-sm text-stone-500">
            Discover Bhopal through local stories.
          </p>
        </div>

        <p className="text-sm text-stone-400">
          Made with ❤️ for Bhopal
        </p>
      </div>
    </footer>
  );
};

export default Footer;