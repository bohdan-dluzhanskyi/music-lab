export function createCompositionEditGate() {
  let owner: symbol | undefined;

  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach(listener => listener());
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    isLocked: () => owner !== undefined,

    acquire(): symbol | undefined {
      if (owner !== undefined) return undefined;
      owner = Symbol('composition edit lock');
      notify();
      return owner;
    },

    transfer(current: symbol): symbol | undefined {
      if (owner !== current) return undefined;
      owner = Symbol('composition edit lock');
      notify();
      return owner;
    },

    release(current: symbol): boolean {
      if (owner !== current) return false;
      owner = undefined;
      notify();
      return true;
    },
  };
}

export const compositionEditGate = createCompositionEditGate();
