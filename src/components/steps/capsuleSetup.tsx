import type { BottleDesign } from "../editor/BottleEditor.tsx";
import { capsule } from "../../constants/capsule.ts";

interface Iprop {
  design: any;
  updateDesign: (newDesign: Partial<BottleDesign>) => void;
  nextPage: () => void;
  previousPage: ()=> void;
}

function CapsuleSetup({ design, updateDesign, nextPage, previousPage }: Iprop) {
  return (
    <>
      <div>
        <label className="font-semibold">Capsule Color:</label>
        <input
          type="color"
          value={design.capsuleColor}
          onChange={(e) => updateDesign({ ...design, capsuleColor: e.target.value })}
          className="ml-4 mt-10"
        />
      </div>
      {/* Bottle selection */}
      <div className="w-full h-62.5 rounded-2xl flex gap-1">
        {capsule[design.type].map((cap, idx) => (
          <div key={idx}
            className={`h-full w-62.5 border rounded-lg cursor-pointer p-4 flex flex-col items-center justify-center ${
                  design.capsule === cap.previewImage ? "border-cyan-300" : "border-gray-300"
                }`}
                onClick={() => updateDesign({ ...design, capsule: cap.previewImage })}
          >
            <div className="w-full h-44 flex items-center justify-center">
              <img src={cap.image} className="h-36 w-20" />
            </div>
            <p className="mt-3">{cap.name}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8">
        <button className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer" onClick={previousPage}>
          Back
        </button>
        <button
          onClick={nextPage}
          className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer"
        >
          Next Page
        </button>
      </div>
    </>
  );
}

export default CapsuleSetup;
