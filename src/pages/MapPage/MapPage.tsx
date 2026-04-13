import { Box } from "@mui/material";
import { MapExplorer, MapExplorerContextProvider, useMapExplorer, type Camera } from "map-explorer";
import "map-explorer/styles.css";
import { useEffect, useRef, useState } from "react";
import { utils } from "../../utils";

const LOCAL_STORAGE_PINS = utils.id("pins", "list");
const LOCAL_STORAGE_CAMERA_X = utils.id("camera", "x");
const LOCAL_STORAGE_CAMERA_Y = utils.id("camera", "y");
const LOCAL_STORAGE_CAMERA_ZOOM = utils.id("camera", "zoom");

interface LoadedCamera {
    x: string;
    y: string;
    zoom: string;
}

function cameraFromLoadedCamera(loaded: LoadedCamera): Camera {
    return {
        x: parseFloat(loaded.x),
        y: parseFloat(loaded.y),
        zoom: parseFloat(loaded.zoom),
    };
}

function loadPinFromStorage(id: string) {
    const x = localStorage.getItem(utils.id("pin", id, "x"));
    const y = localStorage.getItem(utils.id("pin", id, "y"));
    const visible = localStorage.getItem(utils.id("pin", id, "visible"));
    const name = localStorage.getItem(utils.id("pin", id, "name"));
    const description = localStorage.getItem(utils.id("pin", id, "description"));

    if (x === null || y === null || visible === null) {
        return null;
    }

    return {
        id,
        x: parseFloat(x),
        y: parseFloat(y),
        visible: visible === "true",
        name,
        description,
    };
}

function loadFromStorage(): { camera: Camera | null, pins: any[] | null } {
    const possibleCamera = {
        x: localStorage.getItem(LOCAL_STORAGE_CAMERA_X),
        y: localStorage.getItem(LOCAL_STORAGE_CAMERA_Y),
        zoom: localStorage.getItem(LOCAL_STORAGE_CAMERA_ZOOM),
    };

    const camera = (
        possibleCamera.x === null || possibleCamera.y === null || possibleCamera.zoom === null 
            ? null 
            : cameraFromLoadedCamera(possibleCamera as LoadedCamera)
    );

    let pins: any[] | null;
    const pinsListString = localStorage.getItem(LOCAL_STORAGE_PINS);
    if (pinsListString === null) {
        pins = null;
    }
    else {
        const pinsList: string[] = JSON.parse(pinsListString);
        pins = pinsList.map(pinId => loadPinFromStorage(pinId)).filter(pin => pin != null);
    }

    return {
        camera,
        pins
    };
}

function PinStorage({ pin }: { pin: any }) {
    useEffect(() => {
        localStorage.setItem(utils.id("pin", pin.id, "x"), String(pin.x));
    }, [pin.id, pin.x]);

    useEffect(() => {
        localStorage.setItem(utils.id("pin", pin.id, "y"), String(pin.y));
    }, [pin.id, pin.y]);

    useEffect(() => {
        localStorage.setItem(utils.id("pin", pin.id, "visible"), String(pin.visible));
    }, [pin.id, pin.visible]);

    useEffect(() => {
        localStorage.setItem(utils.id("pin", pin.id, "name"), pin.name);
    }, [pin.id, pin.name]);

    useEffect(() => {
        localStorage.setItem(utils.id("pin", pin.id, "description"), pin.description);
    }, [pin.id, pin.description]);

    return null;
}

function Storage() {
    const { pins, camera } = useMapExplorer();
    const previousListOfPins = useRef<string[]>([]);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_CAMERA_X, String(camera.x));
    }, [camera.x]);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_CAMERA_Y, String(camera.y));
    }, [camera.y]);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_CAMERA_ZOOM, String(camera.zoom));
    }, [camera.zoom]);

    useEffect(() => {
        const listOfPins = pins.map(pin => pin.id);
        if (utils.arrayEquals(listOfPins, previousListOfPins.current)) return;

        localStorage.setItem(LOCAL_STORAGE_PINS, JSON.stringify(listOfPins));
        console.log("setting list of pins", listOfPins)
        previousListOfPins.current = listOfPins;
    }, [pins]);

    return (
        pins.map(pin => <PinStorage key={pin.id} pin={pin} />)
    );
}

function MapPageInner() {
    const { setCamera, setPins } = useMapExplorer();
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const { camera, pins } = loadFromStorage();

        // currently does nothing since, after loading an image, the map explorer
        // centers it.
        if (camera !== null) setCamera(camera);

        if (pins !== null) setPins(pins);
        
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInitialized(true);
    
    }, [setCamera, setPins]);

    return (
        <Box>
            <MapExplorer width={1200} height={800} image="/Tayira.webp" />
            { initialized && <Storage /> }
        </Box>
    );
}

export function MapPage() {
    return (
        <MapExplorerContextProvider>
            <MapPageInner />
        </MapExplorerContextProvider>
    );
}
