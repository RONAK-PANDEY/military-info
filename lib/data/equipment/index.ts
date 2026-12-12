import { firearmsEquipment } from "./firearms";
import { firearmsExtra } from "./firearms-extra";
import { landEquipment } from "./land";
import { landExtra } from "./land-extra";
import { aircraftEquipment } from "./aircraft";
import { aircraftExtra } from "./aircraft-extra";
import { navalEquipment } from "./naval";
import { navalExtra } from "./naval-extra";
import { unmannedEquipment } from "./unmanned";
import { unmannedExtra } from "./unmanned-extra";
import { technologyEquipment } from "./technology";
import { technologyExtra } from "./technology-extra";
import { imageManifest } from "./image-manifest";
import type { Equipment } from "@/lib/types";

const rawEquipment: Equipment[] = [
  ...firearmsEquipment,
  ...firearmsExtra,
  ...landEquipment,
  ...landExtra,
  ...aircraftEquipment,
  ...aircraftExtra,
  ...navalEquipment,
  ...navalExtra,
  ...unmannedEquipment,
  ...unmannedExtra,
  ...technologyEquipment,
  ...technologyExtra,
];

export const equipment: Equipment[] = rawEquipment.map((item) => {
  const media = imageManifest[item.slug];
  if (!media) return item;
  const { imageNote: _removed, ...rest } = item;
  return {
    ...rest,
    image: media.localPath,
    imageCredit: media.imageCredit,
    imageLicense: media.imageLicense,
    imageSourceUrl: media.imageSourceUrl,
  };
});
