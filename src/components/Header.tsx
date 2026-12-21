type HeaderProps = {
    title: string;
};

const Header = ({ title }: HeaderProps) => {
    return (
        <header className="bg-fuchsia-500 text-black py-4 shadow">
            <h1 className="text-center text-3xl font-bold font-serif">{title}</h1>
        </header>
    );
};

export default Header;