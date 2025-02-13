import {
    Action,
    composeContext,
    generateObjectDeprecated,
    HandlerCallback,
    IAgentRuntime,
    Memory,
    ModelClass,
    State,
} from '@elizaos/core';

import { Handshake, KeyringKms } from 'handshake';
import { transferTemplate } from '../../templates/index';
import { transferErc20Examples } from '../../example';

const getTransferDetails = async (
    state: State,
    runtime: IAgentRuntime,
): Promise<{
    recipientAddress: 'string';
    amount: number;
    tokenAddress: 'string';
}> => {
    const context = composeContext({
        state,
        template: transferTemplate,
    });

    const transferDetails = (await generateObjectDeprecated({
        runtime,
        context,
        modelClass: ModelClass.SMALL,
    })) as {
        recipientAddress: 'string';
        amount: number;
        tokenAddress: 'string';
    };

    return transferDetails;
};

export const transferErc20: Action = {
    name: 'transfer_erc20',
    description: 'Transfer an erc20 token using the Keyring network',
    similes: [],
    examples: transferErc20Examples,
    validate: async (_runtime: IAgentRuntime, message: Memory) => {
        return true;
    },
    handler: async (
        runtime: IAgentRuntime,
        message: Memory,
        state?: State,
        options?: { [key: string]: unknown },
        callback?: HandlerCallback,
    ): Promise<boolean> => {
        try {
            const privateKey = runtime.getSetting('HANDSHAKE_PK');
            const handshake = new Handshake();
            const wallet = handshake.walletManager.createNewWallet('wallet1', {
                kms: {
                    constructor: KeyringKms,
                    configs: {
                        instancePrivateKey: privateKey,
                    },
                },
            });

            const transferDetails = await getTransferDetails(state, runtime);

            const txHash = await handshake.assetsManager.transferToken(
                wallet,
                transferDetails.amount,
                transferDetails.recipientAddress,
                transferDetails.tokenAddress,
            );

            if (callback) {
                callback({
                    text: `Transfer completed successfully! This is the transaction hash: ${txHash}`,
                    content: {
                        success: true,
                        txHash,
                    },
                });
            }

            return true;
        } catch (err) {
            console.error(err);

            callback({
                text: `Transfer failed`,
                content: {},
            });

            throw err;
        }
    },
};
