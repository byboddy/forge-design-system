import { createContext } from 'react';

/** Where an item sits: at the top level of the navigation, or in the tree of a group. */
export type SideNavLevel = 'top' | 'tree';

export const SideNavLevelContext = createContext<SideNavLevel>('top');
