import { Upload } from "lucide-react";
import type { BottleDesign } from "../editor/BottleEditor";
import { useRef } from "react";

interface Iprop {
  design: any;
  updateDesign: (newDesign: Partial<BottleDesign>) => void;
  nextPage: () => void;
  previousPage: () => void;
}

function LabelSetup({ design, updateDesign, nextPage, previousPage }: Iprop) {
    const fileInputRef = useRef<HTMLInputElement | null>(null)
  return (
    <>
      <div>
        <div className="w-full h-56 border-2 border-dashed border-gray-400 rounded-2xl flex flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center text-center">
            <Upload className="h-12 w-12 text-gray-400" />
            <p className="mt-4 text-sm text-gray-600">
              Select Labels or drag and drop here
            </p>
            <p className="mt-1 text-xs text-gray-500">
              JPG, PNG or PDF files up to 10MB
            </p>
          </div>
          <input
            type="file"
            multiple
            ref={fileInputRef}
            accept=".jpg,.jpeg,.png,.pdf"
            className="mt-10 block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-[#038DAD]-50 file:text-[#038DAD]-700
              hover:file:bg-[#038DAD]-100 hover:cursor-pointer"
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <button
          className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer"
          onClick={previousPage}
        >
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

export default LabelSetup;
