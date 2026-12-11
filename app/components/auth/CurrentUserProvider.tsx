import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { GetCurrentUserDocument, type UserFragment } from "~/types/__generated__/graphql";

export const USER_FRAGMENT = gql`
  fragment User on User {
    id
    email
    full_name
    preferred_name
    pronouns
    join_date
    setup_complete
    archived
    notes
    force_archive
    groups {
      id
    }
  }
`;

const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      ...User
    }
  }
`;

interface CurrentUserContextValue {
  user: UserFragment | null;
  loading: boolean;
  isAuthenticated: boolean;
  refetchUser: () => Promise<unknown>;
}

const CurrentUserContext = createContext<CurrentUserContextValue | undefined>(
  undefined
);

export function CurrentUserProvider({ children }: { children: ReactNode }) {

  const currentUser = useQuery(GetCurrentUserDocument)

  const value = useMemo<CurrentUserContextValue>(() => {
    const user = currentUser.data?.currentUser ?? null;

    return {
      user: user,
      loading: currentUser.loading,
      isAuthenticated: Boolean(user),
      refetchUser: () => currentUser.refetch(),
    };
  }, [currentUser]);

  return (
    <CurrentUserContext.Provider value={value}>
      {children}
    </CurrentUserContext.Provider>
  );
}

export function useCurrentUser() {
  const ctx = useContext(CurrentUserContext);
  if (!ctx) {
    throw new Error("useCurrentUser must be used within a CurrentUserProvider");
  }
  return ctx;
}