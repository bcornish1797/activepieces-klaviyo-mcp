import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const removeProfileFromListAction = createAction({
  name: 'remove_profile_from_list',
  displayName: 'Remove Profile from List',
  description: 'Remove a profile from a list in Klaviyo',
  props: {
    listId: Property.ShortText({
      displayName: 'List ID',
      required: true,
    }),
    profileId: Property.ShortText({
      displayName: 'Profile ID',
      required: true,
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;
    const { listId, profileId } = context.propsValue;

    const response = await httpClient.sendRequest({
      method: HttpMethod.DELETE,
      url: `https://a.klaviyo.com/api/lists/${listId}/relationships/profiles`,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
        'content-type': 'application/vnd.api+json',
      },
      body: {
        data: [{
          type: 'profile',
          id: profileId,
        }],
      },
    });

    return response.body;
  },
});
