import { useEffect, useState } from "react";
import {questions} from "../data/Questions.ts";

export const useQuiz = () => {
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);

    const finished = index === questions.length;

    useEffect(() => {
        document.title = finished ? `Σκορ: ${score}` : `Ερώτηση ${index + 1}`;
    }, [index, score, finished]);

    const answer = (option: string) => {
        if (option === questions[index].answer) setScore(score + 1);
        setIndex(index + 1);
    };

    const reset = () => {
        setIndex(0);
        setScore(0);
    };

    return { current: questions[index], score, total: questions.length, finished, answer, reset };
};