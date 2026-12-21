import { useEffect, useState } from "react";
import { questions } from "../data/Questions.ts";

export const useQuiz = () => {
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);

    const finished = index === questions.length;
    const isCorrect = selected !== null && selected === questions[index].answer;

    useEffect(() => {
        document.title = finished ? `Σκορ: ${score}` : `Ερώτηση ${index + 1}`;
    }, [index, score, finished]);

    // περιμένει 1 δευτερόλεπτο και πάει στην επόμενη ερώτηση
    useEffect(() => {
        if (selected === null) return;

        const timer = setTimeout(() => {
            setSelected(null);
            setIndex((i) => i + 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [selected]);

    const answer = (option: string) => {
        if (selected !== null) return; // αγνοεί δεύτερο κλικ
        setSelected(option);
        if (option === questions[index].answer) setScore(score + 1);
    };

    const reset = () => {
        setIndex(0);
        setScore(0);
        setSelected(null);
    };

    return { index, current: questions[index], score, total: questions.length, finished, selected, isCorrect, answer, reset };
};