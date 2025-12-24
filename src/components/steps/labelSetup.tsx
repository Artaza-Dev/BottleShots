import { Upload, X } from "lucide-react";
import type { BottleDesign } from "../editor/BottleEditor";
import { useRef, useState } from "react";

interface Iprop {
  design: any;
  updateDesign: (newDesign: Partial<BottleDesign>) => void;
  download: () => void;
  previousPage: () => void;
}

function LabelSetup({ design, updateDesign, download, previousPage }: Iprop) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<string[]>([]);

  const fileHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;
    const preview = Array.from(selectedFiles).map((file) =>
      URL.createObjectURL(file)
    );
    // append new files to previous files
    setFile((prev) => [...prev, ...preview]);
  };

  const removeHandler = (index: any) => {
    setFile((prev) => prev.filter((_, i) => i !== index));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <div>
        <div className="w-full h-56 border-2 border-dashed border-gray-400 rounded-2xl flex flex-col items-center justify-center">
          {file.length !== 0 ? (
            <>
              <div className="w-full h-56 gap-3 flex items-center justify-center">
                {file.length > 0 &&
                  file?.map((val, index) => (
                    <div
                      className={`h-32 w-52 rounded-xl border ${
                        val === design.label
                          ? "border-cyan-400 bg-cyan-200/30"
                          : "border-gray-300 bg-gray-300/30"
                      }  p-2`}
                      onClick={() => updateDesign({ ...design, label: val })}
                      key={index}
                    >
                      <div
                        className="flex justify-end cursor-pointer"
                        onClick={() => removeHandler(index)}
                      >
                        <X />
                      </div>
                      <div className="w-full h-24 pb-3">
                        <img src={val} className="h-full w-full" />
                      </div>
                    </div>
                  ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center justify-center text-center">
                <Upload className="h-12 w-12 text-gray-400" />
                <p className="mt-4 text-sm text-gray-600">
                  Select Labels from here
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  JPG, PNG or PDF files up to 10MB
                </p>
              </div>
            </>
          )}
          <input
            type="file"
            multiple
            ref={fileInputRef}
            onChange={(e) => fileHandler(e)}
            accept=".jpg,.jpeg,.png,.pdf"
            className="mt-5 block w-full text-sm text-gray-500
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
          onClick={download}
          className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer"
        >
          Download Bottle
        </button>
      </div>
    </>
  );
}

export default LabelSetup;
