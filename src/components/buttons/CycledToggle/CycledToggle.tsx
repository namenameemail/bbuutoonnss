import * as React from "react";
import classNames from "classnames";
import {Button, ButtonEventData} from "../Button";

const defaultGetValue = (item: any) => item?.value;
const defaultGetText = (item: any) => item?.text;

export interface CycledToggleEventData extends ButtonEventData {
    item: any
    items: any[]
}

export interface CycledToggleProps {
    className?: string
    name?: string
    items: any[]
    value?: any

    nullText?: string
    nullAble?: boolean

    br?: number
    width?: number

    pressed?: boolean
    autofocus?: boolean
    autoblur?: boolean

    onChange(data?: CycledToggleEventData): void

    getValue?(item: any): any

    getText?(item: any): any
}

export interface CycledToggleImperativeHandlers {
    click(e?: ButtonEventData["e"]): void
}

function nextItem(items: any[], value: any, getValue: (item: any) => any, nullAble?: boolean) {
    const nextIndex = items.findIndex(item => getValue(item) === value) + 1;

    if (items[nextIndex]) return items[nextIndex];
    if (nullAble) return null;
    return items[0];
}

export const CycledToggle = React.forwardRef<CycledToggleImperativeHandlers, CycledToggleProps>(function CycledToggle(props, ref) {
    const {
        value,
        items,
        getValue = defaultGetValue,
        getText = defaultGetText,
        className,
        nullText = "-",
        pressed,
        autofocus,
        autoblur,
        name,
        onChange,
        nullAble,
    } = props;

    const [valueMap, setValueMap] = React.useState<Record<string, any>>({});
    const initialPropsRef = React.useRef(props);

    const cycle = React.useCallback((current: any, e?: ButtonEventData["e"]) => {
        const item = nextItem(items, current, getValue, nullAble);

        onChange({
            value: item ? getValue(item) : null,
            item,
            e,
            items,
            name,
        });
    }, [getValue, items, name, nullAble, onChange]);

    const handleClick = React.useCallback((data?: ButtonEventData) => {
        cycle(data?.value, data?.e);
    }, [cycle]);

    React.useImperativeHandle(ref, () => ({
        click: (e) => {
            cycle(value, e);
        },
    }), [cycle, value]);

    React.useEffect(() => {
        const current = initialPropsRef.current;
        const readValue = current.getValue ?? defaultGetValue;

        if (!current.value && !current.nullAble) {
            current.onChange({
                value: readValue(current.items[0]),
                item: current.items[0],
                items: current.items,
                name: current.name,
            });
        }
    }, []);

    React.useEffect(() => {
        setValueMap(items.reduce((res: Record<string, any>, item) => {
            res[getValue(item)] = item;
            return res;
        }, {}));
    }, [getValue, items]);

    const valueItem = valueMap[value];

    return (
        <Button
            className={classNames(className, "cycled-toggle")}
            value={value}
            onClick={handleClick}
            pressed={pressed}
            autofocus={autofocus}
            autoblur={autoblur}
        >{valueItem ? getText(valueItem) : nullText}</Button>
    );
});
