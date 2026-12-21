type ProgressBarProps = {
    completed: number;
    total: number;
};

const ProgressBar = ({ completed, total }: ProgressBarProps) => {
    const percent = Math.round((completed / total) * 100);

    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span>{completed} / {total} ερωτήσεις</span>
                <span>{percent}%</span>
            </div>
            <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
                <div
                    className="h-full bg-fuchsia-500 transition-all duration-500"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;