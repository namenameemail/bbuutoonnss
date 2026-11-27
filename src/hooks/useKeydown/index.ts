import {DependencyList, useCallback, useEffect} from "react";

export const useKeydown = (callback: (event: KeyboardEvent) => void, deps: DependencyList) => {
    const handler = useCallback(callback, deps);
    useEffect(() => {
        document.addEventListener("keydown", handler);

        return () => {
            document.removeEventListener("keydown", handler);
        };
    }, [handler]);
}