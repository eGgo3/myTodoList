import { createContext } from "react";

type delFuncType = (theID: number) => void;

export const DeleteContext = createContext<delFuncType>(() => {});
