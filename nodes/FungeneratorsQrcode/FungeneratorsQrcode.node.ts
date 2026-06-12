import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class FungeneratorsQrcode implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Fungenerators Qrcode',
                name: 'N8nDevFungeneratorsQrcode',
                icon: { light: 'file:./fungenerators-qrcode.svg', dark: 'file:./fungenerators-qrcode.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Fungenerators API integrates all site generators into workflows or apps.',
                defaults: { name: 'Fungenerators Qrcode' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevFungeneratorsQrcodeApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
