import type { Modal } from "@owlbear-rodeo/sdk/lib/types/Modal";
import { utils } from "../../utils";

export const MAP_MODAL_ID = utils.id("modal", "map");
export const MAP_MODAL_URL = "/map";

export const MAP_MODAL: Modal = {
    id: MAP_MODAL_ID,
    url: MAP_MODAL_URL,
    width: 1200,
    height: 800,
    hidePaper: false,
};

export { MapPage } from "./MapPage";
