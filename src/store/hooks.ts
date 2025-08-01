import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store";

export const useAppDispatch: () => AppDispatch = useDispatch;

// con esto le decimos a Ts que cuando realicemos un thunk, lo trabajaremos por medio de la ayuda de redux/toolkit -> AsyncThunkAction 