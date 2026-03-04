import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const findTagByNameAction = createAction({
  name: 'find_tag_by_name',
  displayName: 'Find Tag by Name',
  description: 'Find a tag in Klaviyo by name',
  props: {
    name: Property.ShortText({
      displayName: 'Tag Name',
      required: true,
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;
    const { name } = context.propsValue;

    const response = await httpClient.sendRequest({
      method: HttpMethod.GET,
      url: `https://a.klaviyo.com/api/tags?filter=equals(name,"${name}")&page[size]=10`,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
      },
    });

    return response.body;
  },
});
