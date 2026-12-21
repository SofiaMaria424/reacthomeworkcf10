import { useQuiz } from "../hooks/useQuiz.ts";

const Quiz = () => {
    const { current, score, total, finished, answer, reset } = useQuiz();

    if (finished) {
        return (
            <div className="text-center">
                <p className="text-xl mb-4">Σκορ: {score} / {total}</p>
                <button className="border rounded px-4 py-2" onClick={reset}>Ξανά</button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto flex flex-col gap-3">
            <h2 className="text-lg font-semibold">{current.question}</h2>
            {current.options.map((option) => (
                <button
                    key={option}
                    className="border rounded px-4 py-2 hover:bg-fuchsia-200"
                    onClick={() => answer(option)}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

export default Quiz;