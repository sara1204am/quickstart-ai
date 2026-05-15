export interface Plugin {
  id: string;
  name: string;
  type: 'agent' | 'viewer' | 'engine' | 'flow' | 'provider';
  init: () => void | Promise<void>;
}

export class PluginRegistry {
  private static plugins: Map<string, Plugin> = new Map();

  static register(plugin: Plugin) {
    console.log(`[PluginRegistry] Initializing plugin: ${plugin.name} (${plugin.id})`);
    this.plugins.set(plugin.id, plugin);
    plugin.init();
  }

  static getPlugin(id: string) {
    return this.plugins.get(id);
  }
}
