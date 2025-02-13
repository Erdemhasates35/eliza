import { Plugin } from '@elizaos/core';
import { transferErc20 } from './actions/transfer-erc20';

const handshakePlugin: Plugin = {
    name: 'handshake',
    description: 'Plugin for interacting with many decentralized KMS using a single interface',
    actions: [transferErc20],
};

export { handshakePlugin };
