/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable import/no-unresolved */
import { extractArgTypes } from '@storybook/react/dist/modern/client/docs/extractArgTypes';
import { addParameters, addArgTypesEnhancer } from '@storybook/react-native';
import { enhanceArgTypes } from '@storybook/docs-tools';

addArgTypesEnhancer(enhanceArgTypes);

addParameters({
  docs: {
    extractArgTypes,
  },
});
