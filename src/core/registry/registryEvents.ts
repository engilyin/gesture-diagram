type PackListener = (packName: string) => void

class RegistryEventEmitter {
  private registeredListeners: PackListener[] = []
  private unregisteredListeners: PackListener[] = []

  onPackRegistered(fn: PackListener): () => void {
    this.registeredListeners.push(fn)
    return () => {
      this.registeredListeners = this.registeredListeners.filter(l => l !== fn)
    }
  }

  onPackUnregistered(fn: PackListener): () => void {
    this.unregisteredListeners.push(fn)
    return () => {
      this.unregisteredListeners = this.unregisteredListeners.filter(l => l !== fn)
    }
  }

  emitRegistered(packName: string): void {
    this.registeredListeners.slice().forEach(fn => fn(packName))
  }

  emitUnregistered(packName: string): void {
    this.unregisteredListeners.slice().forEach(fn => fn(packName))
  }
}

export const registryEvents = new RegistryEventEmitter()
