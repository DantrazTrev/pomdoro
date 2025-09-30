const { app, BrowserWindow, Menu, Tray, nativeImage, shell } = require('electron');
const path = require('path');

let mainWindow;
let tray = null;

function createWindow() {
    // Create the browser window with cute styling
    mainWindow = new BrowserWindow({
        width: 550,
        height: 900,
        minWidth: 400,
        minHeight: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        },
        icon: path.join(__dirname, 'assets/icon.png'),
        titleBarStyle: 'hiddenInset',
        backgroundColor: '#667eea',
        show: false,
        frame: true,
        resizable: true,
        title: 'Kawaii Pomodoro Timer 🍅💕'
    });

    // Load the index.html file
    mainWindow.loadFile('index.html');

    // Show window when ready
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Create system tray icon
    createTray();

    // Prevent app from closing, minimize to tray instead
    mainWindow.on('close', (event) => {
        if (!app.isQuiting) {
            event.preventDefault();
            mainWindow.hide();
        }
    });

    // Handle window closed
    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Create application menu
    createMenu();
}

function createTray() {
    // Create tray icon
    const iconPath = path.join(__dirname, 'assets/tray-icon.png');
    tray = new Tray(iconPath);
    
    const contextMenu = Menu.buildFromTemplate([
        {
            label: 'Show App',
            click: () => {
                mainWindow.show();
            }
        },
        {
            label: 'Start Timer',
            click: () => {
                mainWindow.webContents.executeJavaScript('startTimer()');
                mainWindow.show();
            }
        },
        {
            label: 'Pause Timer',
            click: () => {
                mainWindow.webContents.executeJavaScript('pauseTimer()');
            }
        },
        {
            type: 'separator'
        },
        {
            label: 'Quit',
            click: () => {
                app.isQuiting = true;
                app.quit();
            }
        }
    ]);

    tray.setToolTip('Kawaii Pomodoro Timer 🍅');
    tray.setContextMenu(contextMenu);

    // Show window on tray double-click
    tray.on('double-click', () => {
        mainWindow.show();
    });
}

function createMenu() {
    const template = [
        {
            label: 'File',
            submenu: [
                {
                    label: 'Hide',
                    accelerator: 'CmdOrCtrl+H',
                    click: () => {
                        mainWindow.hide();
                    }
                },
                {
                    type: 'separator'
                },
                {
                    label: 'Quit',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => {
                        app.isQuiting = true;
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Timer',
            submenu: [
                {
                    label: 'Start',
                    accelerator: 'Space',
                    click: () => {
                        mainWindow.webContents.executeJavaScript('startTimer()');
                    }
                },
                {
                    label: 'Pause',
                    accelerator: 'P',
                    click: () => {
                        mainWindow.webContents.executeJavaScript('pauseTimer()');
                    }
                },
                {
                    label: 'Reset',
                    accelerator: 'R',
                    click: () => {
                        mainWindow.webContents.executeJavaScript('resetTimer()');
                    }
                }
            ]
        },
        {
            label: 'View',
            submenu: [
                {
                    label: 'Reload',
                    accelerator: 'CmdOrCtrl+R',
                    click: () => {
                        mainWindow.reload();
                    }
                },
                {
                    label: 'Toggle Developer Tools',
                    accelerator: 'F12',
                    click: () => {
                        mainWindow.webContents.toggleDevTools();
                    }
                },
                {
                    type: 'separator'
                },
                {
                    label: 'Always on Top',
                    type: 'checkbox',
                    checked: false,
                    click: (menuItem) => {
                        mainWindow.setAlwaysOnTop(menuItem.checked);
                    }
                }
            ]
        },
        {
            label: 'Help',
            submenu: [
                {
                    label: 'About',
                    click: () => {
                        shell.openExternal('https://github.com');
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

// App event handlers
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    } else {
        mainWindow.show();
    }
});

// Prevent multiple instances
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
} else {
    app.on('second-instance', () => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.focus();
        }
    });
}