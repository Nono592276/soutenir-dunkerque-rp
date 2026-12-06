
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const http = require('http');
const fs = require('fs/promises');

function createWindow() {
    const win = new BrowserWindow({
        width: 1500,
        height: 950,
        minWidth: 1100,
        minHeight: 700,
        title: 'ETS2 WAZE',
        backgroundColor: '#101318',
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    win.loadFile(path.join(__dirname, 'src', 'index.html'));
}

// RÉCUPÉRER LES DONNÉES D'ETS2
function getTelemetry() {
    return new Promise((resolve, reject) => {
        const request = http.get(
            'http://127.0.0.1:25555/api/ets2/telemetry',
            (response) => {
                let body = '';

                response.setEncoding('utf8');
                response.on('data', chunk => body += chunk);

                response.on('end', () => {
                    if (response.statusCode !== 200) {
                        reject(new Error('Erreur HTTP ' + response.statusCode));
                        return;
                    }

                    try {
                        resolve(JSON.parse(body));
                    } catch {
                        reject(new Error('Réponse JSON invalide'));
                    }
                });
            }
        );

        request.setTimeout(3000, () => {
            request.destroy(new Error('Délai de connexion dépassé'));
        });

        request.on('error', () => {
            reject(new Error('Serveur ETS2 introuvable'));
        });
    });
}

ipcMain.handle('telemetry:get', async () => {
    return await getTelemetry();
});

// RÉCUPÉRER LES ROUTES DE LA CARTE
ipcMain.handle('map:get-roads', async () => {
    const roadsPath = path.join(
        __dirname,
        'src',
        'assets',
        'roads-test.json'
    );

    const content = await fs.readFile(roadsPath, 'utf8');

    return JSON.parse(content);
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
