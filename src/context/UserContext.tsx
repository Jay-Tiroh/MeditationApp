// context/UserContext.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const USER_STORAGE_KEY = "user_profile";

type UserProfile = {
  username: string;
  email: string;
  fullname?: string;
  about?: string;
};

type UserContextType = {
  user: UserProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  setUser: (user: UserProfile) => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
  clearUser: () => Promise<void>;
};

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted user on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem(USER_STORAGE_KEY);
        if (stored) setUserState(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load user from storage", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  const setUser = useCallback(async (newUser: UserProfile) => {
    try {
      await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
      setUserState(newUser);
    } catch (e) {
      console.error("Failed to persist user", e);
    }
  }, []);

  const clearUser = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(USER_STORAGE_KEY);
      setUserState(null);
    } catch (e) {
      console.error("Failed to clear user from storage", e);
    }
  }, []);

  const updateUser = useCallback(async (updates: Partial<UserProfile>) => {
    try {
      setUserState((prevUser) => {
        if (!prevUser) return prevUser;

        const updatedUser = { ...prevUser, ...updates };

        // persist updated user
        AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));

        return updatedUser;
      });
    } catch (e) {
      console.error("Failed to update user", e);
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        setUser,
        clearUser,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
};
