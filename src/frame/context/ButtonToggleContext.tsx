import { createContext, useState, type PropsWithChildren } from "react";
interface ButtonToggleContext {
  isOpenToggle: boolean;
  setOpenToggle: (isOpen: boolean) => void;
}

export const ButtonToggleContext = createContext({} as ButtonToggleContext);

export const ButtonToggleProvider = ({ children }: PropsWithChildren) => {
  const [toggleButton, setToggleButton] = useState(false);

  const setOpenToggle = (isOpen: boolean) => setToggleButton(isOpen);

  return (
    <ButtonToggleContext value={{ isOpenToggle: toggleButton, setOpenToggle }}>
      {children}
    </ButtonToggleContext>
  );
};
