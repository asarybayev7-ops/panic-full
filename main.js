const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const isWeb = url => /^https:\/\//.test(url);

function createWindow() {
  const win = new BrowserWindow({
    width: 1180, height: 860, minWidth: 380, minHeight: 500,
    title: 'AzamatPanick',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  // Ссылки на источники открываются в обычном браузере, а не внутри программы
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isWeb(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    e.preventDefault();
    if (isWeb(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(() => {
  // На Mac меню нужно, чтобы работали Cmd+C и Cmd+V
  Menu.setApplicationMenu(process.platform === 'darwin'
    ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }])
    : null);
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
