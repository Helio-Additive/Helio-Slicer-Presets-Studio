export const INSTALLED_SYSTEM_PROFILES_SUBDIRECTORY = "/resources/profiles";
export const INSTALLED_SYSTEM_PROFILES_SUBDIRECTORY_MACOS =
  "/Contents/Resources/profiles";
export const LOADED_SYSTEM_PROFILES_SUBDIRECTORY = "/system";
export const LOADED_USER_PROFILES_SUBDIRECTORY = "/user";
export const DEFAULT_USER_PROFILE_FOLDER = "default";
export const LOADED_USER_PROFILES_BASE_SUBDIRECTORY = "/base";
export const MACHINE_SUBDIRECTORY = "/machine";
export const FILAMENT_SUBDIRECTORY = "/filament";
export const PROCESS_SUBDIRECTORY = "/process";

export type SlicerType = "orca" | "bambu";

export type DirectoryDefaults = {
  installationDirectory: string;
  dataSubdirectory: string;
};

export const slicerDefinitions: Record<
  SlicerType,
  {
    displayName: string;
    directoryDefaults: Record<"win32" | "darwin", DirectoryDefaults>;
  }
> = {
  orca: {
    displayName: "OrcaSlicer",
    directoryDefaults: {
      win32: {
        installationDirectory: "C:/Program Files/OrcaSlicer",
        dataSubdirectory: "/AppData/Roaming/OrcaSlicer",
      },
      darwin: {
        installationDirectory: "/Applications/OrcaSlicer.app",
        dataSubdirectory: "/Library/Application Support/OrcaSlicer",
      },
    },
  },
  bambu: {
    displayName: "Bambu Studio",
    directoryDefaults: {
      win32: {
        installationDirectory: "C:/Program Files/Bambu Studio",
        dataSubdirectory: "/AppData/Roaming/BambuStudio",
      },
      darwin: {
        installationDirectory: "/Applications/BambuStudio.app",
        dataSubdirectory: "/Library/Application Support/BambuStudio",
      },
    },
  },
};

// Shared filament library that OrcaSlicer ships. Bambu Studio has no equivalent.
export const FILAMENT_LIBRARY_VENDOR = "OrcaFilamentLibrary";

export const NEW_FILE_FILE_NAME_PLACEHOLDER = "newFile";
