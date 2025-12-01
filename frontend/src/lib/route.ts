import { IconType } from 'react-icons';
import { FaUsers, FaHome } from 'react-icons/fa';

export interface MenuItem {
  path: string;
  label: string;
  icon: IconType;
}

export const menuItems: MenuItem[] = [
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: FaHome,
  },
  {
    path: '/users',
    label: 'Usuários',
    icon: FaUsers,
  },
];

