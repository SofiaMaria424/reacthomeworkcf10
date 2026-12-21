type HeaderProps = {
    title: string;
};

const Header = ({ title }: HeaderProps) => {
    return (
        <header className="bg-stone-100 p-3">
            <div className="rounded-2xl bg-gradient-to-b from-[#9d8b98] to-[#b5a3ae] py-6 shadow-inner">
                <h1 className="text-center text-7xl uppercase tracking-[0.3em] indent-[0.3em] font-['Varela_Round'] text-transparent [-webkit-text-stroke:3px_#fff7fb] drop-shadow-[0_0_10px_#f5a8ff]">
                    {title}
                </h1>
            </div>
        </header>
    );
};

export default Header;