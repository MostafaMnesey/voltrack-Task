"use client";
import React from "react";
import { Provider } from "react-redux";
import store from "../store.js";
import { Toaster } from "react-hot-toast";

export default function ProviderRedux({ children }) {
  return (
    <>
      <Provider store={store}>
        {children}
        <Toaster />
      </Provider>
    </>
  );
}
