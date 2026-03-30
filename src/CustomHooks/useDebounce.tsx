import { useEffect, useState } from "react";

const useDebounce = (value: string, delay: number): string => {
    const [debounced, setDebounced] = useState<string>(value);

    useEffect(() => {
        const timeOut = setTimeout(() => {
            setDebounced(value);
        }, delay);

        return () => clearTimeout(timeOut)
    }, [value, delay])
    // console.log('debounced', debounced)
    return debounced;
}

export default useDebounce;