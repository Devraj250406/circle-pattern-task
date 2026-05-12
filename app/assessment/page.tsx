"use client";
import { useState } from "react";

const CIRCLES = [
    // The Center Circle
    { id: 1, top: "50%", left: "50%" },

    // The Inner Square (Still overlapping the center)
    { id: 2, top: "40%", left: "40%" }, // Inner Top-Left
    { id: 3, top: "40%", left: "60%" }, // Inner Top-Right
    { id: 4, top: "60%", left: "40%" }, // Inner Bottom-Left
    { id: 5, top: "60%", left: "60%" }, // Inner Bottom-Right

    // The Outer 4 Circles (Pushed further out to remove overlap)
    { id: 6, top: "20%", left: "50%" }, // Outer Top - moved from 25% to 15%
    { id: 7, top: "80%", left: "50%" }, // Outer Bottom - moved from 75% to 85%
    { id: 8, top: "50%", left: "20%" }, // Outer Left - moved from 25% to 15%
    { id: 9, top: "50%", left: "80%" }, // Outer Right - moved from 75% to 85%
];

export default function Assessment() {
    const [order, setOrder] = useState<number[]>([]);
    const [isDeactivating, setIsDeactivating] = useState(false);

    const handleClick = (id: number) => {
        if (isDeactivating || order.includes(id)) return;

        const newOrder = [...order, id];
        setOrder(newOrder);

        if (newOrder.length === CIRCLES.length) {
            setIsDeactivating(true);

            const interval = setInterval(() => {
                setOrder((prev) => {
                    if (prev.length === 0) {
                        clearInterval(interval);
                        setIsDeactivating(false);
                        return [];
                    }
                    return prev.slice(0, -1);
                });
            }, 500);
        }
    };

    return (
        <main className="flex min-h-screen bg-black items-center justify-center p-4">
            <div className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px]">
                {CIRCLES.map((circle) => (
                    <div
                        key={circle.id}
                        onClick={() => handleClick(circle.id)}
                        style={{
                            top: circle.top,
                            left: circle.left,
                            transform: "translate(-50%, -50%)"
                        }}
                        className={`
              absolute w-20 h-20 md:w-28 md:h-28 rounded-full border border-gray-500 
              transition-all duration-300 cursor-pointer
              ${order.includes(circle.id) ? "bg-white border-white" : "bg-transparent"}
            `}
                    />
                ))}
            </div>
        </main>
    );
}