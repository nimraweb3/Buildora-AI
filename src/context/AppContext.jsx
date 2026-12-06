import { createContext, useContext, useEffect, useState } from "react";
import api from "../Api/api.js";


const AppContext = createContext(undefined);


export function AppContextProvider({ children }) {

    // Auth States

    const [user, setUser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);

    // Auth Actions

    useEffect(() => {
        let isMounted = true;

        const checkSession = async () => {
            try {
                const { data } = await api.get("/api/auth/me");
                if (isMounted) setUser(data.user);
            } catch {
                if (isMounted) setUser(null);
            } finally {
                if (isMounted) setLoadingUser(false);
            }
        };

        checkSession();
        return () => {
            isMounted = false;
        };
    }, []);



    return (

        <AppContext.Provider value={{ user, loadingUser }}>

            {children}
        </AppContext.Provider>
    )
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (context == undefined) {
        throw new Error("useAppContext must be used within a AppContextProvider")
    }

    return context;
}



