import '../style.css';
import { mount } from '../ui.mjs';
import { formatLabel } from './types';
document.title = formatLabel('مختبر الفرونت');
mount(document.getElementById('root')!);
