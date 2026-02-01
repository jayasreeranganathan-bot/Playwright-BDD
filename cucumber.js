module.exports = {
  default: [
    '--format json:reports/cucumber_report.json',
    '--format-options \'{"snippetInterface":"async-await"}\'',
    '--require-module ts-node/register',
    '--require src/support/**/*.ts',
    '--require src/steps/**/*.ts',
    'src/features/**/*.feature',
    '--parallel 1',
    '--format pretty',
    '--tags @test'
  ].join(' ')
};
