import { AppDispatch } from "@/store";
import { useDispatch } from "react-redux";

// 👇 create a typed hook
export const useAppDispatch: () => AppDispatch = useDispatch;