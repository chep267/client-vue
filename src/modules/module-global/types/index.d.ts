/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** types */
import type * as TypeComponent from '@module-global/types/component.d';
import type * as TypeStore from '@module-global/types/store.d';

declare global {
    namespace App.ModuleGlobal {
        export import Component = TypeComponent;
        export import Store = TypeStore;
    }
}
