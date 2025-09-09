import { NativeSyntheticEvent, NativeScrollEvent } from "react-native"

export type NativeScrollProps={
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  }