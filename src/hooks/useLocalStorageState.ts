import { useEffect, useState } from "react";

/**
 * 题目 1：实现一个带过期时间的 useLocalStorageState
要求：封装一个 Hook，行为类似 useState，但自动同步到 localStorage，并支持设置数据过期时间（TTL）。过期后视为 null 或初始值。
 * @param key 
 * @param defaultValue 
 * @param ttl 
 * @returns 
 */

type StorageItem<T> = {
    value: T;
    timestamp: number;
};

export function useLocalStorage<T>(
    key: string,
    defaultValue: T,
    ttl?: number,
): [T, (value: T) => void] {
    const getInitialValue = (): T => {
        try {
            const cached = localStorage.getItem(key);

            if (cached == null) {
                const newItem: StorageItem<T> = { value: defaultValue, timestamp: Date.now() };
                localStorage.setItem(key, JSON.stringify(newItem));
                return defaultValue;
            }

            const parsed = JSON.parse(cached);

            // todo 判断超时
            if (ttl !== undefined && Date.now() - parsed?.timestamp > ttl) {
                const newItem: StorageItem<T> = { value: defaultValue, timestamp: Date.now() };
                localStorage.setItem(key, JSON.stringify(newItem));
                return defaultValue;
            }

            return parsed?.value;


        } catch (error) {
            console.error('Error reading localStorage, using default value', error);
            const newItem: StorageItem<T> = { value: defaultValue, timestamp: Date.now() };
            localStorage.setItem(key, JSON.stringify(newItem));
            return defaultValue;
        }

    }

    const [data, setData] = useState<T | null>(getInitialValue);

    const setValue = (value: T) => {
        try {
            const item: StorageItem<T> = {
                value,
                timestamp: Date.now(),
            };
            localStorage.setItem(key, JSON.stringify(item));
            setData(value);
        } catch (error) {
            console.error('Error setting localStorage', error);
        }
    };

    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            console.log("%c Line:70 🥐 event", "color:#b03734", event);
            if (event.key === key && event.newValue !== null) {
                try {
                    const parsedNewItem = JSON.parse(event.newValue) as StorageItem<T>;
                    setData(parsedNewItem.value);

                } catch(error) {
                    console.log('Error parsing new storage value:', error);
                }
            }
        }

        window.addEventListener('storage', handleStorageChange);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        }
    }, [key]);


    return [
        data as T,
        setValue
    ]
}