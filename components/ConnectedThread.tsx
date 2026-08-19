import React, { useEffect, useState, useCallback } from 'react';

interface ConnectedThreadProps {
    containerRef: React.RefObject<HTMLElement | null>;
    cardSelector?: string;
    color?: string;
    strokeWidth?: number;
    dashArray?: string;
    slack?: number;
    showPins?: boolean;
    zIndex?: string;
    className?: string;
}

export const ConnectedThread: React.FC<ConnectedThreadProps> = ({
    containerRef,
    cardSelector = '[data-thread-card]',
    color = '#dc2626',
    strokeWidth = 2.5,
    dashArray = '6 3',
    slack = 16,
    showPins = false,
    zIndex = 'z-0',
    className = '',
}) => {
    const [pathD, setPathD] = useState<string>('');
    const [pinPoints, setPinPoints] = useState<{ x: number; y: number }[]>([]);

    const updatePoints = useCallback(() => {
        if (!containerRef.current) return;
        
        requestAnimationFrame(() => {
            const container = containerRef.current;
            if (!container) return;
            const containerRect = container.getBoundingClientRect();

            if (containerRect.width === 0 || containerRect.height === 0) return;

            // Query all card elements inside container
            const cards = Array.from(container.querySelectorAll(cardSelector)) as HTMLElement[];
            
            // Filter visible cards
            const visibleCards = cards.filter(c => c.offsetWidth > 0 && c.offsetHeight > 0);

            if (visibleCards.length < 2) {
                setPathD('');
                setPinPoints([]);
                return;
            }

            // Calculate connection point for each card
            const points = visibleCards.map((card) => {
                const pinElement = card.querySelector('[data-thread-pin]');
                if (pinElement) {
                    const pinRect = pinElement.getBoundingClientRect();
                    return {
                        x: pinRect.left + pinRect.width / 2 - containerRect.left,
                        y: pinRect.top + pinRect.height / 2 - containerRect.top,
                    };
                }

                const cardRect = card.getBoundingClientRect();
                return {
                    x: cardRect.left + cardRect.width * 0.85 - containerRect.left, // Default near top-right pin position
                    y: cardRect.top + 10 - containerRect.top,
                };
            });

            setPinPoints(points);

            // Build quadratic bezier curves: p1 -> p2 -> p3 -> ...
            let d = '';
            for (let i = 0; i < points.length - 1; i++) {
                const p1 = points[i];
                const p2 = points[i + 1];

                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist === 0) continue;

                const midX = (p1.x + p2.x) / 2;
                
                // Calculate natural catenary sag proportional to horizontal distance
                const sag = Math.min(Math.abs(dx) * 0.1, slack);
                const midY = (p1.y + p2.y) / 2 + sag;

                if (i === 0) {
                    d += `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} `;
                }

                d += `Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} `;
            }

            setPathD(d);
        });
    }, [containerRef, cardSelector, slack]);

    useEffect(() => {
        updatePoints();
        const container = containerRef.current;
        if (!container) return;

        const resizeObserver = new ResizeObserver(() => {
            updatePoints();
        });
        resizeObserver.observe(container);

        window.addEventListener('resize', updatePoints, { passive: true });

        const timer1 = setTimeout(updatePoints, 100);
        const timer2 = setTimeout(updatePoints, 500);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', updatePoints);
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [containerRef, updatePoints]);

    if (!pathD || pinPoints.length < 2) return null;

    return (
        <svg
            className={`absolute inset-0 w-full h-full pointer-events-none ${zIndex} overflow-visible ${className}`}
        >
            <defs>
                {/* Red Thread Drop Shadow Filter */}
                <filter id="red-thread-shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.45" />
                </filter>
            </defs>

            {/* Red Thread Line */}
            <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#red-thread-shadow)"
            />

            {/* Red Thread Knot Caps on each pin */}
            {showPins &&
                pinPoints.map((pt, idx) => (
                    <g key={idx} transform={`translate(${pt.x}, ${pt.y})`}>
                        <circle cx="0" cy="0" r="3.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
                        <circle cx="0" cy="0" r="1.2" fill="#7f1d1d" />
                    </g>
                ))}
        </svg>
    );
};

export default ConnectedThread;
