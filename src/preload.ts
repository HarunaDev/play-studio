// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge } from "electron";

const preload = {
    get_dir: (path?: string) => {
        // 
        ""
    }
}

contextBridge.exposeInMainWorld('play-studio', preload)

export type Tpreload = typeof preload