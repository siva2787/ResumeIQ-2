import { useEffect } from 'react';

export function useCursor() {
    useEffect(() => {
        // Trail dots
        const TRAIL_COUNT = 8;
        const trail: HTMLDivElement[] = [];

        for (let i = 0; i < TRAIL_COUNT; i++) {
            const dot = document.createElement('div');
            dot.className = 'cursor-trail';
            dot.style.opacity = String(1 - i / TRAIL_COUNT);
            dot.style.width = `${6 - i * 0.5}px`;
            dot.style.height = `${6 - i * 0.5}px`;
            document.body.appendChild(dot);
            trail.push(dot);
        }

        const positions: { x: number; y: number }[] = Array(TRAIL_COUNT).fill({ x: 0, y: 0 });
        let mouseX = 0, mouseY = 0;
        let raf: number;

        const onMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        const animate = () => {
            positions.unshift({ x: mouseX, y: mouseY });
            positions.length = TRAIL_COUNT;

            trail.forEach((dot, i) => {
                const p = positions[i] || positions[positions.length - 1];
                dot.style.left = `${p.x}px`;
                dot.style.top = `${p.y}px`;
            });

            raf = requestAnimationFrame(animate);
        };

        document.addEventListener('mousemove', onMove);
        raf = requestAnimationFrame(animate);

        return () => {
            trail.forEach(d => d.remove());
            cancelAnimationFrame(raf);
            document.removeEventListener('mousemove', onMove);
        };
    }, []);
}