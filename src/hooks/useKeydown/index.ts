import {DependencyList, useEffect} from "react";

export const useKeydown = (callback: (event: KeyboardEvent) => void, deps: DependencyList) => {
    useEffect(() => {
        document.addEventListener("keydown", callback);

        return () => {
            document.removeEventListener("keydown", callback);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}
