import { HttpMethod, httpClient } from '@activepieces/pieces-common';
import { createAction, Property } from '@activepieces/pieces-framework';

export const updateProfileAction = createAction({
  name: 'update_profile',
  displayName: 'Update Profile',
  description: 'Update an existing profile in Klaviyo',
  props: {
    profileId: Property.ShortText({
      displayName: 'Profile ID',
      required: true,
    }),
    email: Property.ShortText({
      displayName: 'Email',
      required: false,
    }),
    firstName: Property.ShortText({
      displayName: 'First Name',
      required: false,
    }),
    lastName: Property.ShortText({
      displayName: 'Last Name',
      required: false,
    }),
    phoneNumber: Property.ShortText({
      displayName: 'Phone Number',
      required: false,
    }),
  },
  async run(context) {
    const apiKey = context.auth as string;
    const { profileId, email, firstName, lastName, phoneNumber } = context.propsValue;

    const attributes: Record<string, any> = {};
    if (email) attributes.email = email;
    if (firstName) attributes.first_name = firstName;
    if (lastName) attributes.last_name = lastName;
    if (phoneNumber) attributes.phone_number = phoneNumber;

    const response = await httpClient.sendRequest({
      method: HttpMethod.PATCH,
      url: `https://a.klaviyo.com/api/profiles/${profileId}`,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        accept: 'application/vnd.api+json',
        revision: '2024-02-15',
        'content-type': 'application/vnd.api+json',
      },
      body: {
        data: {
          type: 'profile',
          id: profileId,
          attributes,
        },
      },
    });

    return response.body;
  },
});
