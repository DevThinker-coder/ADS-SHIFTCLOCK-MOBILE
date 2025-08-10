/* eslint-disable global-require */
export default function getStories() {
  return [
    require('../src/components/Typography/typography.stories'),
    require('../src/components/Button/button.stories'),
    require('../src/components/Input/input.stories'),
    require('../src/components/Select/select.stories'),
    require('../src/components/StatsCard/stats-card.stories'),
    require('../src/components/Overview/overview.stories'),
    require('../src/components/PhoneInput/phone-input.stories'),
  ];
}
