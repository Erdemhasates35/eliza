import { ActionExample } from '@elizaos/core';

export const transferErc20Examples: ActionExample[][] = [
    [
        {
            user: '{{user1}}',
            content: {
                text: 'I need to transfer 10 usdc to 0x123 on Arbitrum. This is the token address: 0x23454d3',
            },
        },
        {
            user: '{{agent}}',
            content: {
                text: 'Let me complete the transfer.',
                action: 'transfer_erc20',
            },
        },
    ],
    [
        {
            user: '{{user1}}',
            content: {
                text: 'I want to transfer 10 usdc to 0x123 on Arbitrum. This is the token address: 0x23454d3',
            },
        },
        {
            user: '{{agent}}',
            content: {
                text: 'Let me complete the transfer.',
                action: 'transfer_erc20',
            },
        },
    ],
    [
        {
            user: '{{user1}}',
            content: {
                text: 'send 10 usdc to 0x123 on Arbitrum. This is the token address: 0x23454d3',
            },
        },
        {
            user: '{{agent}}',
            content: {
                text: 'Let me complete the transfer.',
                action: 'transfer_erc20',
            },
        },
    ],
];
