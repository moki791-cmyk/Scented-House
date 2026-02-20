export interface Brand {
  id: number;
  name: string;
  meta: string;
  desc: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: number;
  label: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
}