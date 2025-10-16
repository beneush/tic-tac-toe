export default function Square({ value, onClick }: { value: string | null; onClick: () => void ; row: number; col: number }) {
    return (
        <button className="w-30 h-30 border rounded-xl hover:cursor-pointer" onClick={onClick}>
            {value}
        </button>
    );
}