/// <reference types="vite-plugin-electron/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * The built directory structure
     *
     * ```tree
     * ├─┬─┬ dist
     * │ │ └── index.html
     * │ │
     * │ ├─┬ dist-electron
     * │ │ ├── main.js
     * │ │ └── preload.js
     * │
     * ```
     */
    APP_ROOT: string
    /** /dist/ or /public/ */
    VITE_PUBLIC: string
  }
}

// Used in Renderer process, expose in `preload.ts`
interface Window {
  ipcRenderer: import('electron').IpcRenderer
  todoAPI: {
    list: () => Promise<Array<{ id: number; text: string; completed: boolean }>>
    create: (text: string) => Promise<{ id: number; text: string; completed: boolean }>
    toggle: (
      id: number,
      completed: boolean,
    ) => Promise<{ id: number; text: string; completed: boolean }>
    remove: (id: number) => Promise<void>
  }
}
