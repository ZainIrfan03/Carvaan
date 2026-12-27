import { hydrateRoot } from 'react-dom/client';
import App from './App';

export function hydratePage(Page) {
  const data = JSON.parse(document.querySelector('#page-data').textContent);
  hydrateRoot(document.querySelector('#root'), <App {...data} Page={Page} />);
}
