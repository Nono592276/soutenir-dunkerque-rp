
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ETS2WAZE', {
    appName: 'ETS2 WAZE',
    version: '1.0.0',

    getTelemetry: () => {
        return ipcRenderer.invoke('telemetry:get');
    },

    getRoads: () => {
        return ipcRenderer.invoke('map:get-roads');
    }
});
