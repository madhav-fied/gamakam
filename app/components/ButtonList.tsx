"use client";

import type { ButtonProps } from "./Button";
import Button from "./Button";

export interface ButtonListProps {
    buttons: Array<ButtonProps>
}

export default function ButtonList({ buttons }: ButtonListProps) {
    return (
        <div className="flex gap-2">
            {
                buttons.map((button: ButtonProps, idx: number) => {
                    return (
                        <Button key={idx} {...button} />
                    )
                })
            }
        </div>
    )
}