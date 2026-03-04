import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const findProfileByEmailAction = createAction({
  name: 'find_profile_by_email',
  displayName: 'Find Profile by Email',
  description: 'Find a profile in Klaviyo by email',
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
      method: HttpMethod.GET,
      url: `https://a.klaviyo.com/api/profiles?filter=equals(email,"${email}")&page[size]=10`,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
      },
    });

    return response.body;
  },
});
