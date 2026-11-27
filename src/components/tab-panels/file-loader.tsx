import { State, useHookstate } from "@hookstate/core";
import { open } from "@tauri-apps/api/dialog";
import { slicerDefinitions, SlicerType } from "../../lib/constants";
import { globalState } from "../../lib/state-store";
import FieldButton from "./field-button";
import InputComponent from "./input-component";

export default function FileLoader() {
  const {
    orcaInstallationPath,
    orcaDataDirectory,
    errLoadingInstallationPath,
    errLoadingDataPath,
    os,
    slicer,
  } = useHookstate(globalState);

  const slicerName = slicerDefinitions[slicer.get()].displayName;

  const handleClick = async (
    stateObj: State<string | undefined, {}>,
    getApp: boolean = false
  ) => {
    const selected = await open({
      directory: !getApp,
      multiple: false,
    });

    if (typeof selected === "string") {
      stateObj.set(selected);
    }
  };

  const clearPath = (stateObj: State<string | undefined, {}>) => {
    stateObj.set(undefined);
  };

  return (
    <>
      <div className="mb-4">
        <div className="text-sm font-medium mb-2">Slicer</div>
        <div className="flex gap-2">
          {(Object.keys(slicerDefinitions) as SlicerType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => slicer.set(key)}
              className={
                "px-4 py-2 rounded border " +
                (slicer.get() === key
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100")
              }
            >
              {slicerDefinitions[key].displayName}
            </button>
          ))}
        </div>
      </div>
      <InputComponent
        label={`${slicerName} Installation Directory`}
        type="button"
        onClick={() => handleClick(orcaInstallationPath, os.get() == "darwin")}
        value={orcaInstallationPath.get()}
        placeholder="Pick a directory/folder"
        rightChild={
          <FieldButton
            text="Clear"
            onClick={() => clearPath(orcaInstallationPath)}
          />
        }
        err={errLoadingInstallationPath.get()}
        allowEdit
      />
      <InputComponent
        label={`${slicerName} Data Directory`}
        type="button"
        onClick={() => handleClick(orcaDataDirectory)}
        value={orcaDataDirectory.get()}
        placeholder="Pick a directory/folder"
        rightChild={
          <FieldButton
            text="Clear"
            onClick={() => clearPath(orcaDataDirectory)}
          />
        }
        err={errLoadingDataPath.get()}
        allowEdit
      />
    </>
  );
}
