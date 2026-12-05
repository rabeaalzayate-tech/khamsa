import { StaticArticle } from '../types';
import { project2050Level00Articles } from './project-2050-level-00';
import { project2050Level01Articles } from './project-2050-level-01';
import { project2050Level02Articles } from './project-2050-level-02';
import { project2050Level03Articles } from './project-2050-level-03';
import { project2050Level04Articles } from './project-2050-level-04';
import { project2050Level05Articles } from './project-2050-level-05';
import { project2050Level06Articles } from './project-2050-level-06';
import { project2050Level07Articles } from './project-2050-level-07';

export const project2050Articles: StaticArticle[] = [
  ...project2050Level00Articles,
  ...project2050Level01Articles,
  ...project2050Level02Articles,
  ...project2050Level03Articles,
  ...project2050Level04Articles,
  ...project2050Level05Articles,
  ...project2050Level06Articles,
  ...project2050Level07Articles,
];
