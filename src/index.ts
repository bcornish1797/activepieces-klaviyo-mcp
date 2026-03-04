import { createPiece, PieceAuth } from '@activepieces/pieces-framework';
import { PieceCategory } from '@activepieces/shared';
import { createListAction } from './lib/actions/create-list';
import { createProfileAction } from './lib/actions/create-profile';
import { updateProfileAction } from './lib/actions/update-profile';
import { addProfileToListAction } from './lib/actions/add-profile-to-list';
import { findListByNameAction } from './lib/actions/find-list-by-name';
import { findProfileByEmailAction } from './lib/actions/find-profile-by-email';
import { findTagByNameAction } from './lib/actions/find-tag-by-name';
import { removeProfileFromListAction } from './lib/actions/remove-profile-from-list';
import { subscribeProfileAction } from './lib/actions/subscribe-profile';
import { unsubscribeProfileAction } from './lib/actions/unsubscribe-profile';

export const actions = [
  createListAction,
  createProfileAction,
  updateProfileAction,
  addProfileToListAction,
  findListByNameAction,
  findProfileByEmailAction,
  findTagByNameAction,
  removeProfileFromListAction,
  subscribeProfileAction,
  unsubscribeProfileAction,
];

export const metadata = createPiece({
  displayName: 'Klaviyo',
  auth: PieceAuth.SecretText({
    displayName: 'Klaviyo Private API Key',
    description: 'Enter your Klaviyo private API key.',
    required: true,
  }),
  minimumSupportedRelease: '0.20.0',
  logoUrl: 'https://cdn.activepieces.com/pieces/klaviyo.png',
  authors: ['openclaw'],
  categories: [PieceCategory.MARKETING],
  actions,
  triggers: [],
});

export default metadata;
