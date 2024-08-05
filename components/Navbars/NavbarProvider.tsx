import { useState, createContext, PropsWithChildren, useContext } from "react";

const NavbarContext = createContext({
  updateShowForms: (show: boolean) => null,
  showForms: false,
});

export function useScreen() {
  return useContext(NavbarContext);
}

export function NavbarProvider(props: PropsWithChildren) {
  const [showForms, setShowForms] = useState(false);

  return (
    <NavbarContext.Provider
      value={{
        updateShowForms: (show: boolean) => {
          setShowForms(show);
          return null;
        },
        showForms,
      }}
    >
      {props.children}
    </NavbarContext.Provider>
  );
}
