import { NAV_ITEMS } from "./navItems";

type RouteKey = (typeof NAV_ITEMS)[number]["key"];

export const ROUTES = NAV_ITEMS.reduce(
  (acc, item) => {
    acc[item.key] = item.href;
    return acc;
  },
  {} as Record<RouteKey, string>,
);
