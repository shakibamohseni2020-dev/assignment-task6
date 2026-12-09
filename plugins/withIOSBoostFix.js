const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

module.exports = function withIOSBoostFix(config) {
  return withDangerousMod(config, [
    'ios',
    async (config) => {
      const podfilePath = path.join(
        config.modRequest.platformProjectRoot,
        'Podfile'
      );

      let contents = fs.readFileSync(podfilePath, 'utf8');

      const flag = '_LIBCPP_ENABLE_CXX17_REMOVED_UNARY_BINARY_FUNCTION';

      const fix = `
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_config|
        definitions = build_config.build_settings['GCC_PREPROCESSOR_DEFINITIONS'] || ['$(inherited)']
        definitions = [definitions] unless definitions.is_a?(Array)
        definitions << '${flag}'
        build_config.build_settings['GCC_PREPROCESSOR_DEFINITIONS'] = definitions.uniq
      end
    end
`;

      if (!contents.includes(flag)) {
        const marker = /post_install do \|installer\|/;

        if (!marker.test(contents)) {
          throw new Error('Podfile post_install hook not found');
        }

        contents = contents.replace(
          marker,
          (match) => match + '\n' + fix
        );

        fs.writeFileSync(podfilePath, contents);
      }

      return config;
    },
  ]);
};