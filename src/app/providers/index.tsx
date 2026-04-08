import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "./apollo";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
};
