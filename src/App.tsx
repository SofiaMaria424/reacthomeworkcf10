import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import Quiz from "./components/Quiz.tsx";

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header title="React Quiz CF10" />
            <main className="flex-1 p-6">
                <Quiz />
            </main>
            <Footer />
        </div>
    );
}

export default App;
