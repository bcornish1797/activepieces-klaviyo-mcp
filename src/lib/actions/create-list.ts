import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const createListAction = createAction({
  name: 'create_list',
  displayName: 'Create List',
  description: 'Create a new list in Klaviyo.',
  props: {
    name: Property.ShortText({
      displayName: 'List Name',
      required: true,
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;

    const response = await httpClient.sendRequest({
      method: HttpMethod.POST,
      url: 'https://a.klaviyo.com/api/lists',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
        'content-type': 'application/vnd.api+json',
      },
      body: {
        data: {
          type: 'list',
          attributes: {
            name: context.propsValue.name,
          },
        },
      },
    });

    return response.body;
  },
});
