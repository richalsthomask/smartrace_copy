import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import {
  isNonProtectedPage,
  isUserLoggedIn,
  validateUserToken,
} from "../../lib/auth";
import PageLoader from "../PageLoader";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // on initial load - run auth check
    authCheck(router.asPath);

    // on route change start - hide page content by setting authorized to false
    // const hideContent = () => setAuthorized(false);
    // router.events.on("routeChangeStart", hideContent);

    // on route change complete - run auth check
    router.events.on("routeChangeComplete", authCheck);

    // unsubscribe from events in useEffect return function
    return () => {
      // router.events.off("routeChangeStart", hideContent);
      router.events.off("routeChangeComplete", authCheck);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function authCheck(url: any) {
    // redirect to login page if accessing a private page and not logged in
    const publicPaths = ["/login", "/error", "/500", "/404", "/400"];
    const path = url.split("?")[0];
    if (!isUserLoggedIn() && !publicPaths.includes(path)) {
      setAuthorized(false);
      router.push({
        pathname: "/login",
        // query: { returnUrl: router.asPath },
      });
    } else if (isUserLoggedIn()) {
      validateUserToken().then((isValid: boolean) => {
        if (!isNonProtectedPage(router.route) && !isValid) {
          setAuthorized(false);
          router.push({
            pathname: "/login",
            // query: { returnUrl: router.asPath },
          });
        } else {
          setTimeout(() => {
            setAuthorized(true);
          }, 1000);
        }
      });
    } else {
      setTimeout(() => {
        setAuthorized(true);
      }, 1000);
    }
  }

  return authorized ? children : <PageLoader />;
}

export default RouteGuard;
