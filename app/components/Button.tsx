"use client";

export interface ButtonProps {
    size: number;
    executable: () => void;
    children: React.ReactNode
}

export default function Button({ size, executable, children }: ButtonProps) {

    return (
        <div className="border border-solid size-12 flex justify-center">
            <button onClick={executable} className="size-full">
                {children}
            </button>
        </div>
    )
}