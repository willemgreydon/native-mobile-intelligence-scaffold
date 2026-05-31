import { Platform, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const isIOS = Platform.OS === "ios";
export const isAndroid = Platform.OS === "android";
export const isWeb = Platform.OS === "web";

export const screenWidth = width;
export const screenHeight = height;

export const isSmallDevice = width < 375;
export const isLargeDevice = width >= 430;

export const platformVersion = Platform.Version;
