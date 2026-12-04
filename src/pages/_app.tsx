import "../styles/globals.css";
import React, { ReactNode } from "react";
import { NextComponentType } from "next";
import type { AppContext, AppInitialProps } from "next/app";
import { AppLayoutProps } from "../../types";

const DefaultLayout = ({ children }: { children: ReactNode }) => (
  <>{children}</>
);

const MyApp: NextComponentType<AppContext, AppInitialProps, AppLayoutProps> = (
  props: AppLayoutProps
) => {
  const { Component, pageProps } = props;

  const Layout = Component.layout || DefaultLayout;

  return (
    <React.Fragment>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </React.Fragment>
  );
};

export default MyApp;
