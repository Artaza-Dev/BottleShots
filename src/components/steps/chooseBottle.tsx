import { bottle } from "../../constants/Bottle";
import type { BottleDesign } from "../editor/BottleEditor.tsx"

interface Iprop{
    design: any,
    updateDesign: (newDesign: Partial<BottleDesign>) => void ,
    nextPage: ()=> void
}

function ChooseBottle({design, updateDesign, nextPage}:Iprop) {
  return (
    <>
    {/* Bottle Color Picker */}
      <div>
        <label className="font-semibold">Bottle Color:</label>
        <input
          type="color"
          value={design.color}
          onChange={(e) => updateDesign({ ...design, color: e.target.value })}
          className="ml-4 mt-10"
        />
      </div>
         {/* Bottle selection */}
      <div className="w-full h-62.5 rounded-2xl flex gap-1">
        {bottle.map((b, idx) => (
          <div
            key={idx}
            className={`h-full w-62.5 border rounded-lg flex flex-col items-center justify-center cursor-pointer ${
              design.type === b.type ? "border-cyan-300" : "border-gray-300"
            }`}
            onClick={() => updateDesign({ ...design, type: b.type })}
          >
            <img src={b.image} className="object-cover h-44" />
            <p>{b.type}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <div></div>
        {/* <button className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg">Back</button> */}
        <button onClick={nextPage} className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer">Next Page</button>
      </div>
    </>
  )
}

export default ChooseBottle