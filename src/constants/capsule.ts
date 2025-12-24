import capsule1 from "../assets/AlsaceCapsule.png";
import screwCap from "../assets/ScrewcapCap.png";
import standard from "../assets/StandardCap.png";
import capsule2 from "../assets/BordeauxCapsule_Standard.png";
import capsule3 from "../assets/BordeauxCapsule_Metallic.png";
import metalic from "../assets/MetallicCap.png"
export const capsule: {
  [key: string]: { name: string; previewImage: string; image: string }[];
} = {
  alsace: [{ name: "screwcap", previewImage: capsule1, image: screwCap}],
  bordeaux: [{name: 'metalic', previewImage: capsule3, image: metalic},
    {name: "standard", previewImage: capsule2, image: standard}
  ]
};
