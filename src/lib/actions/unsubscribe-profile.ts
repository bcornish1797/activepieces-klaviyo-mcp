import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const unsubscribeProfileAction = createAction({
  name: 'unsubscribe_profile',
  displayName: 'Unsubscribe Profile',
  description: 'Unsubscribe a profile from email marketing',
  props: {
    email: Property.ShortText({
      displayName: 'Email',
      required: true,
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;
    const { email } = context.propsValue;

    const response = await httpClient.sendRequest({
      method: HttpMethod.POST,
      url: 'https://a.klaviyo.com/api/profile-subscription-bulk-delete-jobs',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
        'content-type': 'application/vnd.api+json',
      },
      body: {
        data: {
          type: 'profile',
          attributes: {
            email,
          },
        },
      },
    });

    return response.body;
  },
});
