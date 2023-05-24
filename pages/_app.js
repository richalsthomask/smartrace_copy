import React from "react";
import "../styles/globals.css";
import App from "../components/App";
import { appWithTranslation } from "next-i18next";
import { Hydrate, QueryClient, QueryClientProvider } from "react-query";

function MyApp({ Component, pageProps }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // onError: queryErrorHandler,
            staleTime: 300000, // 5 minutes
            cacheTime: 400000, // default cacheTime is 5 minutes; doesn't make sense for staleTime to exceed cacheTime
            refetchOnMount: true,
            refetchOnWindowFocus: true,
            refetchOnReconnect: true,
          },
        },
      })
  );

  return (
    <App
      component={
        <QueryClientProvider client={queryClient}>
          <Hydrate state={pageProps.dehydratedState}>
            <Component {...pageProps} />
          </Hydrate>
        </QueryClientProvider>
      }
    />
  );
}

export default appWithTranslation(MyApp);
