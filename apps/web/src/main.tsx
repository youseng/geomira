import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import './palette.css';
import './stage.css';
import './dialogs.css';
import './card.css';
import './panels.css';
import './script-editor.css';
import './selection.css';
import './text-box.css';
import './claims.css';
import './phone.css';
import './workspace.css';
import './workspace-phone.css';
import './header.css';
import './header-responsive.css';
import './toolbar-find.css';
import './palette-names.css';
import './phone-header.css';
import './discovery.css';
import './present/board.css';

const container = document.getElementById('root');
if (container === null) {
  throw new Error('Geomira: #root element missing from index.html');
}
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
