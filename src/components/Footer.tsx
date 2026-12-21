const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-gray-800 text-gray-300 text-center text-sm py-3">
            © {year} Quiz App
        </footer>
    );
};

export default Footer;