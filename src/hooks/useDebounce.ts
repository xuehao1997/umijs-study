import { useEffect, useRef, useState } from "react";


interface Options {
    wait: number;
}
// const debouncedValue = useDebounce(value, { wait: 500 });
export function useDebounce<T>(
    value: T,
    options: Options
): T {
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const lastExcuted = useRef<number | null>(null);


    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    // ! 如果小于wait，state应该如何操作？？？

    // 检测到当前执行时间 - 上次执行时间 < wait，取消上一次执行，等待wait秒执行
    useEffect(() => {
        const now = Date.now();
        // if (lastExcuted.current === null) lastExcuted.current = now;
        // if (now - lastExcuted.current < options.wait) {
        //     clearTimeout(lastExcuted.current);
        // }

        if (timeoutRef.current) clearTimeout(timeoutRef.current);



        timeoutRef.current = setTimeout(() => {
            setDebouncedValue(value);
        }, options.wait);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        }

        

    }, [value, options.wait]);

    return debouncedValue;
    


}