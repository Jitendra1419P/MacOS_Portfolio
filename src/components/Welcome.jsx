import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';

const FONT_WEIGHTS = {
    subtitle: {
        min: 100,
        max: 400,
        default: 100,
    },
    title: {
        min: 400,
        max: 900,
        default: 400,
    },
};

const VariableText = ({ text, className, baseWeight = 400 }) => {
    return (
        <div aria-label={text} className={className}>
            {[...text].map((char, i) => (
                <span
                    key={i}
                    aria-hidden="true"
                    style={{
                        display: 'inline-block',
                        // Ensure your CSS loads a variable font that supports 'wght'
                        fontVariationSettings: `'wght' ${baseWeight}`,
                        willChange: 'font-variation-settings', // Optimization hint
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </span>
            ))}
        </div>
    );
};

// 1. Refactored to accept container and type as arguments
const setupTextHover = (container, type) => {
    if (!container) return;

    const letters = container.querySelectorAll('span');
    const { min, max, default: base } = FONT_WEIGHTS[type];

    const animateLetter = (letter, weight, duration = 0.25) => {
        gsap.to(letter, {
            duration,
            ease: 'power2.out',
            fontVariationSettings: `'wght' ${weight}`,
            overwrite: 'auto', // Prevents conflicts if mouse moves fast
        });
    };

    const handleMouseMove = (e) => {
        const { left } = container.getBoundingClientRect();
        // Calculate mouse position relative to the container
        const mouseX = e.clientX - left;

        letters.forEach((letter) => {
            const { left: l, width: w } = letter.getBoundingClientRect();
            // Calculate distance from mouse to center of the letter
            const distance = Math.abs(mouseX - (l - left + w / 2));

            // Gaussian calculation for smoothness
            const intensity = Math.exp(-(distance ** 2) / 200000);

            // Interpolate weight based on intensity
            animateLetter(letter, min + (max - min) * intensity);
        });
    };

    // 2. Renamed to handleMouseLeave to match the event listener
    const handleMouseLeave = () => {
        letters.forEach((letter) => animateLetter(letter, base, 0.5));
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 3. Return a cleanup function to remove listeners
    return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
    };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        // 4. Pass the refs and types explicitly
        const titleCleanup = setupTextHover(titleRef.current, 'title');
        const subtitleCleanup = setupTextHover(subtitleRef.current, 'subtitle');

        // Return the cleanup function for React to run on unmount
        return () => {
            if (titleCleanup) titleCleanup();
            if (subtitleCleanup) subtitleCleanup();
        };
    }, []); // Run once on mount

    return (
        <section id="welcome">
            {/* Added ref directly to the wrapper div */}
            <div ref={subtitleRef}>
                <VariableText
                    text="Hey, I'm Jitendra! Welcome to my"
                    className="text-3xl font-georama" // Make sure 'font-georama' supports variable weights
                    baseWeight={100}
                />
            </div>

            <h1 ref={titleRef} className="mt-7">
                <VariableText
                    text="portfolio"
                    className="text-9xl italic font-georama"
                    baseWeight={400}
                />
            </h1>

            <div className="small-screen">
                <p>
                    This Portfolio is designed for desktop/tablet screens only.
                </p>
            </div>
        </section>
    );
};

export default Welcome;
