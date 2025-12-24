import { useState } from "react";
import CanvasStages from "../canvas/CanvasStages";
import CapsuleSetup from "../steps/capsuleSetup";
import ChooseBottle from "../steps/chooseBottle";
import { steps } from "../../constants/steps";
import LabelSetup from "../steps/labelSetup";
type BottleType =
  | "bordeaux"
  | "burgundy"
  | "alsace"
  | "champagne"
  | "port"
  | "rhine";

export interface BottleDesign {
  type: BottleType;
  color: string;
  capsule: string | null;
  capsuleColor: string;
  label: string;
}

const initialDesign: BottleDesign = {
  type: "alsace",
  color: "transparent",
  capsule: null,
  capsuleColor: "",
  label: "",
};

function BottleEditor() {
  const [design, setDesign] = useState<BottleDesign>(initialDesign);
  const [step, setStep] = useState(0);
  // This is used to update design
  const updateDesign = (updates: Partial<BottleDesign>) => {
    setDesign((prev) => ({ ...prev, ...updates }));
  };

  const onNextPage = () => {
    setStep((prev) => Math.min(prev + 1, steps.length - 1));
  };
  const onPreviousPage = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  //  <CapsuleSetup />

  return (
    <div className="p-6 space-y-2">
      <h1 className="text-2xl font-semibold">BottleShots Mini Editor</h1>

      {/* Canvas */}
      <CanvasStages design={design} />

      {step === 0 ? (
        <>
          <ChooseBottle
            design={design}
            updateDesign={updateDesign}
            nextPage={onNextPage}
          />
        </>
      ) : step === 1 ? (
        <>
          <CapsuleSetup
            design={design}
            updateDesign={updateDesign}
            nextPage={onNextPage}
            previousPage={onPreviousPage}
          />
        </>
      ) : step === 2 ? (
        <>
          <LabelSetup
            design={design}
            updateDesign={updateDesign}
            nextPage={onNextPage}
            previousPage={onPreviousPage}
          />
        </>
      ) : null}
    </div>
  );
}

export default BottleEditor;
