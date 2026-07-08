/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** constants */
import { BaseLanguage } from '@module-base/constants/language';

export const vi = {
    [BaseLanguage.component.label.default]: '',
    [BaseLanguage.component.label.start]: 'start',
    [BaseLanguage.component.label.develop]: 'Đang phát triển!',

    [BaseLanguage.component.label.theme.router]: 'Giao diện',
    [BaseLanguage.component.label.theme.dark]: 'Tối',
    [BaseLanguage.component.label.theme.light]: 'Sáng',

    [BaseLanguage.component.label.locale.router]: 'Ngôn ngữ',
    [BaseLanguage.component.label.locale.vi]: 'Tiếng Việt',
    [BaseLanguage.component.label.locale.en]: 'Tiếng Anh',
} as const;
