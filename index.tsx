import './src/index.css';
import { loadTextOverrides } from './src/textOverrides';

void loadTextOverrides().finally(() => import('./mount'));
