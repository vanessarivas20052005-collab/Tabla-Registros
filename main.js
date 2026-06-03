const { app, BrowserWindow } = require('electron');

function crearVentana() {
    const ventana = new BrowserWindow({
        width: 900,
        height: 700
    });

    ventana.loadFile('index.html');
}

app.whenReady().then(crearVentana);