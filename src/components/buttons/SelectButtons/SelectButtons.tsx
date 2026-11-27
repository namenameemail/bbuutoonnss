import * as React from "react";
import classNames from "classnames";
import {ButtonSelect, ButtonSelectEventData} from "../ButtonSelect";
import {ButtonEventData} from "../Button";

export interface SelectButtonsEventData extends ButtonEventData {
    item: any
    items: any[]
    isPrevValue?: boolean
    isNextValue?: boolean
}

export interface SelectButtonsProps {
    className?: string
    itemClassName?: (item?: any) => string
    name?: string
    items: any[]
    value?: any

    nullAble?: boolean

    br?: number
    width?: number

    onChange?(data?: SelectButtonsEventData): void

    onBlur?(): void

    onFocus?(): void

    onItemClick?(data?: SelectButtonsEventData): void

    onItemMouseEnter?(data?: ButtonSelectEventData): void

    onItemMouseLeave?(data?: ButtonSelectEventData): void

    getValue?(item?: any): any

    getText?(item?: any): any

}

export const defaultGetValue = (item?: any) => item?.value;
export const defaultGetText = (item?: any) => item?.text;

export interface SelectButtonsImperativeHandlers {
    focus(): boolean

    nextValue(e?: React.SyntheticEvent<HTMLButtonElement>): void

    prevValue(e?: React.SyntheticEvent<HTMLButtonElement>): void
}

export const SelectButtons = React.forwardRef<SelectButtonsImperativeHandlers, SelectButtonsProps>((props, ref) => {
    const {
        className,
        itemClassName,
        items,
        value,
        name,
        getValue = defaultGetValue,
        getText = defaultGetText,
        br,
        width,
        onItemClick,
        onItemMouseEnter,
        onItemMouseLeave,

        onChange,
        nullAble,
        onBlur,
        onFocus,
    } = props;



    const arrLength = items.length;
    type ButtonSelectHandle = React.ElementRef<typeof ButtonSelect>
    const [elRefs, setElRefs] = React.useState<React.RefObject<ButtonSelectHandle>[]>(
        () => Array.from({ length: arrLength }, () => React.createRef<ButtonSelectHandle>())
    );

    React.useEffect(() => {
        setElRefs(elRefs => (
            Array.from({ length: arrLength }, (_, i) => elRefs[i] || React.createRef<ButtonSelectHandle>())
        ));
    }, [arrLength]);

    const handleClick = React.useCallback(({value: item, e}: ButtonSelectEventData) => {
        let newValue = getValue(item);

        if (nullAble && value === newValue) {
            newValue = null
        }

        onChange && onChange({
            value: newValue,
            e, item, items, name
        });

        onItemClick?.({
            value: newValue,
            e, item, items, name
        });
    }, [onChange, onItemClick, name, items, getValue, nullAble, value]);


    const divRef = React.useRef<HTMLDivElement>(null);

    const timer = React.useRef<NodeJS.Timeout | undefined>(undefined);
    const handleFocus = React.useCallback(() => {
        timer.current && clearTimeout(timer.current);

        onFocus?.();
    }, [onFocus, timer.current]);

    const handleBlur = React.useCallback(() => {
        timer.current = setTimeout(() => {
            onBlur?.();
        }, 100);
    }, [onBlur, timer]);


    React.useImperativeHandle(ref, () => ({
        focus: () => {
            const selectedIndex = items.findIndex((item) => getValue(item) === value);
            const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
            const target = elRefs[targetIndex]?.current;

            if (!target) {
                return false;
            }

            target.focus();
            return true;
        },
        nextValue: (e?: React.SyntheticEvent<HTMLButtonElement>) => {
            const isNextValue = true;

            const currentValueIndex = items.findIndex((item) => getValue(item) === value);

            let newValue;
            let nextValueItem;
            let nextValueIndex = 0;

            if (currentValueIndex === -1) {
                nextValueIndex = 0;
                nextValueItem = items[nextValueIndex];
                newValue = getValue(nextValueItem);


            } else if (currentValueIndex < items.length - 1) {
                nextValueIndex = currentValueIndex + 1;
                nextValueItem = items[nextValueIndex];
                newValue = getValue(nextValueItem);

            } else if (currentValueIndex >= items.length - 1) {
                nextValueIndex = 0;
                nextValueItem = items[nextValueIndex];
                newValue = nullAble
                    ? null
                    : getValue(nextValueItem);
            }

            onChange && onChange({
                value: newValue,
                e,
                item: nextValueItem,
                items, name,
                isNextValue
            });

            elRefs[nextValueIndex]?.current?.focus();
        },
        prevValue: (e?: React.SyntheticEvent<HTMLButtonElement>) => {
            const isPrevValue = true;
            const currentValueIndex = items.findIndex((item) => getValue(item) === value);

            if (currentValueIndex === -1) {
                const item = items[items.length - 1];
                let newValue = getValue(item);

                onChange && onChange({
                    value: newValue,
                    e, item, items, name,
                    isPrevValue
                });
            } else if (currentValueIndex === 0) {
                const item = items[items.length - 1];
                let newValue = nullAble
                    ? null
                    : getValue(item);

                onChange && onChange({
                    value: newValue,
                    e, item, items, name,
                    isPrevValue
                });
            } else if (currentValueIndex <= items.length - 1) {
                const item = items[currentValueIndex - 1];
                let newValue = getValue(item);

                onChange && onChange({
                    value: newValue,
                    e, item, items, name,
                    isPrevValue
                });
            }
        }
    }), [value, handleFocus, items, nullAble, elRefs, getValue]);

    return (
        <div
            className={classNames(className, "select-bbuutoonnss")}
            style={{width: br ? br * (+(width || 70)) : 'auto'}}
            ref={divRef}
        >
            <div className={"select-bbuutoonnss__items"}>
                {items.map((item, index) => (
                    <ButtonSelect
                        ref={elRefs[index]}
                        className={itemClassName?.(item)}
                        name={`${name}.${getValue(item)}`}
                        width={width}
                        value={item}
                        key={index}
                        selected={getValue(item) === value}
                        onMouseEnter={onItemMouseEnter}
                        onMouseLeave={onItemMouseLeave}
                        onBlur={handleBlur}
                        onFocus={handleFocus}
                        onClick={handleClick}
                    >
                        {getText(item)}
                    </ButtonSelect>
                ))}
            </div>
        </div>
    );
});
