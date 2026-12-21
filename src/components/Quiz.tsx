import { useQuiz } from "../hooks/useQuiz.ts";
import ProgressBar from "./ProgressBar.tsx";

const Quiz = () => {
    const { index, current, score, total, finished, selected, isCorrect, answer, reset } = useQuiz();

    if (finished) {
        return (
            <div className="text-center">
                <p className="text-xl mb-4">Σκορ: {score} / {total}</p>
                <button className="border rounded px-4 py-2 bg-white cursor-pointer" onClick={reset}>
                    Ξανά
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto flex flex-col gap-3">
            <ProgressBar completed={selected !== null ? index + 1 : index} total={total} />
            <h2 className="text-lg font-semibold">{current.question}</h2>

            {current.options.map((option) => (
                <button
                    key={option}
                    className="border rounded px-4 py-2 bg-white cursor-pointer hover:bg-fuchsia-200"
                    onClick={() => answer(option)}
                >
                    {option}
                </button>
            ))}

            {selected !== null && (
                <div
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-5xl font-bold text-white shadow-lg ${
                        isCorrect ? "bg-fuchsia-500" : "bg-gray-800"
                    }`}
                >
                    {isCorrect ? "✓" : "✗"}
                </div>
            )}
        </div>
    );
};

export default Quiz;