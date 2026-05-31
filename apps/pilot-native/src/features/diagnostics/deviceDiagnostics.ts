import * as Device from "expo-device";
import * as Application from "expo-application";
import Constants from "expo-constants";

export type DiagnosticItem = {
  id: string;
  label: string;
  value: string;
  category: string;
};

export function getDeviceDiagnostics(): DiagnosticItem[] {
  const deviceType = Device.deviceType !== null ? Device.DeviceType[Device.deviceType] : "Unknown";

  return [
    {
      id: "device-name",
      label: "Device Name",
      value: Device.deviceName ?? "Unknown",
      category: "Device",
    },
    {
      id: "device-model",
      label: "Model",
      value: Device.modelName ?? "Unknown",
      category: "Device",
    },
    {
      id: "device-type",
      label: "Device Type",
      value: deviceType,
      category: "Device",
    },
    {
      id: "device-physical",
      label: "Physical Device",
      value: Device.isDevice ? "Yes" : "Simulator / Emulator",
      category: "Device",
    },
    {
      id: "os-name",
      label: "OS",
      value: Device.osName ?? "Unknown",
      category: "Platform",
    },
    {
      id: "os-version",
      label: "OS Version",
      value: Device.osVersion ?? "Unknown",
      category: "Platform",
    },
    {
      id: "os-build",
      label: "OS Build",
      value: Device.osBuildId ?? "Unknown",
      category: "Platform",
    },
    {
      id: "app-version",
      label: "App Version",
      value: Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? "1.0.0",
      category: "Application",
    },
    {
      id: "app-build",
      label: "Build Number",
      value: Application.nativeBuildVersion ?? "1",
      category: "Application",
    },
    {
      id: "expo-sdk",
      label: "Expo SDK",
      value: Constants.expoConfig?.sdkVersion ?? "unknown",
      category: "Application",
    },
    {
      id: "app-id",
      label: "Bundle ID / Package",
      value: Application.applicationId ?? "unknown",
      category: "Application",
    },
  ];
}
