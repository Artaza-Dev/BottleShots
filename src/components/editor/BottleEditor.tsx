import { useRef, useState } from "react";
import CanvasStages from "../canvas/CanvasStages";
import CapsuleSetup from "../steps/capsuleSetup";
import ChooseBottle from "../steps/chooseBottle";
import { steps } from "../../constants/steps";
import LabelSetup from "../steps/labelSetup";
import type Konva from "konva";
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
  const stageRef = useRef<Konva.Stage>(null);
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
  const handleDownload = () => {
    // this contain stage ref from stage container of React Konva in which we make full bottle model
    const stage = stageRef.current;
    if (!stage) return;
    // we get base64 image from stage which is container in which we create image.
    const dataURL = stage.toDataURL({ pixelRatio: 3 }); // higher pixel ratio for better quality
    // Create a temporary link to download
    const link = document.createElement("a");
    link.download = `${design.type}-bottle.png`;
    link.href = dataURL;
    link.click();
  };

  return (
    <div className="p-6 space-y-2">
      <h1 className="text-2xl font-semibold">BottleShots Mini Editor</h1>
      {/* Canvas */}
      <CanvasStages design={design} stageRef={stageRef} />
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
            download={handleDownload}
            previousPage={onPreviousPage}
          />
        </>
      ) : null}
    </div>
  );
}

export default BottleEditor;
