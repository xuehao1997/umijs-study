import { useEffect, useRef, useState } from "react";


interface Options {
    wait: number,
}
// const throttledValue = useThrottle(value, { wait: 500 });
export function useThrottle<T>(
    value: T,
    options: Options,
): T {
    const [deferredValue, setDeferredValue] = useState<T>(value);
    const lastExecuted = useRef<number | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>();

    useEffect(() => {
        const now = Date.now();
        if (lastExecuted.current === null || now - lastExecuted.current >= options.wait) {
            lastExecuted.current = now;
            setDeferredValue(value);
        } else {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                lastExecuted.current = Date.now();
                setDeferredValue(value);
            }, options.wait - (now - lastExecuted.current));
        }

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        }


    }, [value, options.wait])




    return deferredValue;
}