import React from "react";
import { render, screen } from "@testing-library/react";
import { NativeBaseProvider } from "native-base";
import { Provider as AlertProvider } from "react-alert";
import AlertTemplate from "react-alert-template-basic";
import App from "./App";
import { GAME_TITLE } from "./constants/settings";

test("renders the game title and keyboard", () => {
  render(
    <NativeBaseProvider>
      <AlertProvider template={AlertTemplate}>
        <App />
      </AlertProvider>
    </NativeBaseProvider>
  );

  expect(screen.getByText(GAME_TITLE)).toBeInTheDocument();
  expect(screen.getByText("Enter")).toBeInTheDocument();
});
