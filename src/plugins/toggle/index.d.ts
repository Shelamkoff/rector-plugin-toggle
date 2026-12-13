import type {} from './locale/keys.js'
/**
 * Create the immutable Toggle v2 definition with model-owned open state.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{title:string,content:string,open:boolean}>}
 */
export function createTogglePlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    title: string;
    content: string;
    open: boolean;
}>;
