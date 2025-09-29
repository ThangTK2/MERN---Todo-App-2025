const Footer = () => {
  return (
    <footer className="mt-10 border-t border-border/50 py-4 flex justify-center">
      <p className="text-base font-semibold bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
        © {new Date().getFullYear()} - TK2
      </p>
    </footer>
  );
};

export default Footer;
