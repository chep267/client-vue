/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** constants */
import { BaseLanguage } from '@module-base/constants/language';

export const en = {
    [BaseLanguage.component.label.default]: '',
    [BaseLanguage.component.label.start]: 'start',
    [BaseLanguage.component.label.develop]: 'On develop!',

    [BaseLanguage.component.label.theme.router]: 'Theme',
    [BaseLanguage.component.label.theme.dark]: 'Dark',
    [BaseLanguage.component.label.theme.light]: 'Light',

    [BaseLanguage.component.label.locale.router]: 'Language',
    [BaseLanguage.component.label.locale.vi]: 'Vietnamese',
    [BaseLanguage.component.label.locale.en]: 'English',
} as const;
