import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const subscribeProfileAction = createAction({
  name: 'subscribe_profile',
  displayName: 'Subscribe Profile',
  description: 'Subscribe a profile to email marketing',
  props: {
    email: Property.ShortText({
      displayName: 'Email',
      required: true,
    }),
    listId: Property.ShortText({
      displayName: 'List ID',
      required: false,
    }),
    consent: Property.ShortText({
      displayName: 'Consent',
      required: false,
      description: 'e.g. email_marketing_consent',
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;
    const { email, listId, consent } = context.propsValue;

    const profileData: Record<string, any> = {
      type: 'profile',
      attributes: {
        email,
      },
    };

    if (consent) {
      profileData.attributes[consent] = {
        consent: true,
      };
    }

    const body: Record<string, any> = {
      data: profileData,
    };

    if (listId) {
      body.data.relationships = {
        list: {
          data: {
            type: 'list',
            id: listId,
          },
        },
      };
    }

    const response = await httpClient.sendRequest({
      method: HttpMethod.POST,
      url: 'https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
        'content-type': 'application/vnd.api+json',
      },
      body,
    });

    return response.body;
  },
});
