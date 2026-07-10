/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** type */
export type InputElement = HTMLInputElement | null;

/** * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/** Big data store */
export type ElementContent = Element | (() => Element);
export type Column<Data extends Bigdata = Bigdata> = {
    className?: string;
    dataKey?: BigdataKey<Data>;
    label?: ElementContent;
    sortable?: boolean;
    onClick?(event: MouseEvent<HTMLTableCellElement>, data: { indexRow: number; indexCell: number; item: Data }): void;
    render?(data: { indexRow: number; indexCell: number; item: Data }): Element;
};
export type Bigdata = unknown;

type DeepKeyOf<T> = T extends object
    ? {
          [K in keyof T & (string | number)]: T[K] extends any[]
              ? `${K}`
              : T[K] extends object
                ? `${K}` | `${K}.${DeepKeyOf<T[K]>}`
                : `${K}`;
      }[keyof T & (string | number)]
    : string;
export type BigdataKey<Data extends Bigdata = Bigdata> = DeepKeyOf<Data> | 'id' | 'action';
type BigdataStoreData<Data extends Bigdata = Bigdata> = {
    // state
    element: RefObject<TableVirtuosoHandle | VirtuosoHandle | HTMLTableElement | null> | null;
    loading: boolean;
    isCheckedAll: boolean;
    isIndeterminate: boolean;
    searchKey: string;
    orderBy?: BigdataKey<Data>;
    orderType?: OrderType;
    selectedIds: Set<ItemId>;

    // setup
    hasCheckbox: boolean;
    dataKeyForCheckbox: BigdataKey<Data>;
    searchableKeys: BigdataKey<Data>[];
    filters: { dataKey: BigdataKey<Data>; value: string; fnFilter?: (item: Data) => boolean }[];

    // data
    columns: Column<Data>[];
    emptyContent: ElementContent;
    items: Data[];
    currentItems: Data[];
};
type BigdataStoreAction<Data extends Bigdata = Bigdata> = {
    setup: (data: Partial<BigdataStoreData<Data>>) => void;
    toggleOne: (id: ItemId) => void;
    toggleAll: () => void;
    sort: (orderBy?: BigdataKey<Data>, orderType?: OrderType) => void;
    filter: (filters: BigdataStoreData<Data>['filters']) => void;
    search: (value?: BigdataStoreData<Data>['searchKey']) => void;
    calculateData: (isImmediate?: boolean) => void;
};
export interface BigdataStore<Data extends Bigdata = Bigdata> {
    data: BigdataStoreData<Data>;
    action: BigdataStoreAction<Data>;
}
export interface ComponentWithBigdataStoreProps<Data extends Bigdata = Bigdata> {
    store: UseBoundStore<StoreApi<BigdataStore<Data>>>;
}

/** * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/** virtual table */
export interface VirtualTableProps<Data = unknown> {
    class?: string;
    items?: Data[];
    columns?: {
        title: string;
        value: Data extends Record<string, unknown> ? Exclude<keyof Data, number | symbol> : string;
        sortable?: boolean;
    }[];
}
