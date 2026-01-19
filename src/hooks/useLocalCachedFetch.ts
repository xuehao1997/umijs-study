import { useEffect, useState } from "react";

/**
 * HOC实现、自定义Hook：比如要求实现一个前端缓存优先的自定义 hooks，
 * 优先从 local storage 拿数据，若没有或已过期则从后端回源
 */
const DEFAULT_TTL = 3600000;


export function useCachedFetch<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttl: number = DEFAULT_TTL,
) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const cachedStr = localStorage.getItem(key);
                const now = Date.now();

                if (cachedStr) {
                    const { data: cachedData, timestamp } = JSON.parse(cachedStr);

                    if (now - timestamp < ttl) {
                        setData(cachedData);
                        setLoading(false);
                        return;
                    }
                }

                // 回源
                const freshData = await fetcher();
                localStorage.setItem(
                    key,
                    JSON.stringify({ data: freshData, timestamp:now  })
                );
                setData(freshData);
            } catch (error) {
                console.error('Failed to fetch or parse cache', error);


            } finally {
                setLoading(false);
            }
        }

        fetchData();


        // todo localStorage获取数据
//         const value = localStorage.getItem('value');
//         const currentTimer = value?.split('-')?.[1];

//         if (value && currentTimer - new Date().getTime()) {
// setState(value);

//         } else {
//             (async () => {
//                 const backendValue = await fetch('xxx');
//                 localStorage.setItem('value', `${backendValue}-${new Date().getTime()}`);
//                 setState(backendValue)
//             })()
//         }
    }, [key, ttl, fetcher]);


    return {
        data, loading
    }

}