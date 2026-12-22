import { lazy, useState, type ComponentType } from "react";

export type Preloadable = { preload: () => Promise<unknown> };

/**
 * A code-split page that can be fetched before it is shown. Once `preload` has
 * finished the page renders at once, with no loading screen in between.
 */
export function page<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  let ready: ComponentType<P> | null = null;
  const Lazy = lazy(load) as unknown as ComponentType<P>;
  const Page = (props: P) => {
    // Fixed for the life of the page: swapping it later would remount everything.
    const [Component] = useState<ComponentType<P>>(() => ready ?? Lazy);
    return <Component {...props} />;
  };
  const preload = () =>
    load().then((m) => {
      ready = m.default;
    });
  return Object.assign(Page, { preload });
}
