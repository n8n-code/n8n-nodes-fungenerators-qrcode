import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class FungeneratorsQrcodeApi implements ICredentialType {
        name = 'N8nDevFungeneratorsQrcodeApi';

        displayName = 'Fungenerators Qrcode API';

        icon: Icon = { light: 'file:../nodes/FungeneratorsQrcode/fungenerators-qrcode.svg', dark: 'file:../nodes/FungeneratorsQrcode/fungenerators-qrcode.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Fungenerators Qrcode API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
