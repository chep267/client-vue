// /**
//  *
//  * @author dongntd267@gmail.com
//  *
//  */
//
// /** libs */
// import { create } from 'zustand';
// import { produce, enableMapSet } from 'immer';
// import merge from 'lodash-es/merge';
//
// /** constants */
// import { AppTimer, OrderType } from '@module-base/constants/config';
//
// /** utils */
// import { debounce } from '@module-base/utils/debounce';
// import { deepIncludes, normalizeString } from '@module-base/utils/string';
// import { sortBigdata, getNestedValue } from '@module-base/utils/virtual';
// import { defineStore } from 'pinia';
//
// export const createBigdataStore = <
//     Data extends App.ModuleBase.Component.Bigdata = App.ModuleBase.Component.Bigdata,
// >() => {
//     return defineStore<
//         'toast-store',
//         App.ModuleBase.Store.ToastStore['data'],
//         any,
//         App.ModuleBase.Store.ToastStore['action']
//     >('toast-store', {
//         state: () => structuredClone(defaultData),
//         actions: {
//             setData(data) {
//                 if (!data) return;
//                 this.$patch(data);
//             },
//             close() {
//                 this.show = false;
//             },
//             open(data = {}) {
//                 this.setData({
//                     ...data,
//                     show: true,
//                 });
//             },
//             success(message = '', options = {}) {
//                 this.open({
//                     ...options,
//                     message,
//                     color: 'success',
//                 });
//             },
//             error(message = '', options = {}) {
//                 this.open({
//                     ...options,
//                     message,
//                     color: 'error',
//                 });
//             },
//             warning(message = '', options = {}) {
//                 this.open({
//                     ...options,
//                     message,
//                     color: 'warning',
//                 });
//             },
//         },
//     });
// };
