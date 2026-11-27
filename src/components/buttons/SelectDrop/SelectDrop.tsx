import * as React from "react";
import {
    defaultGetText,
    defaultGetValue,
    SelectButtons, SelectButtonsEventData,
    SelectButtonsImperativeHandlers,
    SelectButtonsProps
} from "../SelectButtons";
import classNames from "classnames";
import "./SelectDrop.css";
import {Button, ButtonImperativeHandlers} from "../Button";

export interface SelectDropProps extends SelectButtonsProps {
    onValueMouseEnter?(): void

    onValueMouseLeave?(): void

    nullText?: string;

    onValueBlur?(): void

    onSelectBlur?(): void
}

export interface SelectDropImperativeHandlers {
    open(): void

    focus(): void
}


export const SelectDrop = React.forwardRef<SelectDropImperativeHandlers, SelectDropProps>(function SelectDrop(_props, ref) {

    const {
        className, nullText, onChange,
        onBlur, onFocus,
        onValueBlur: _onValueBlur,
        onSelectBlur,
        ...props
    } = _props;

    const selectButtonsRef = React.useRef<SelectButtonsImperativeHandlers>(null);
    const valueButtonRef = React.useRef<ButtonImperativeHandlers>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [_open, setOpen] = React.useState(false);

    React.useImperativeHandle(ref, () => ({
        open: () => {
            handleOpen();
        },
        focus: () => {
            valueButtonRef.current?.focus();
        },
    }))

    const handleOpen = React.useCallback(() => {
        setOpen(true);
        setTimeout(() => {
            const resp = selectButtonsRef.current?.focus();
            if (!resp) {
                setOpen(false);
                setTimeout(() => valueButtonRef.current?.focus(), 0);
            }
        }, 0);
    }, [setOpen, valueButtonRef]);


    const handleChange = React.useCallback((data: SelectButtonsEventData) => {

        onChange?.(data);


        if (_open && !(data.isNextValue || data.isPrevValue)) {
            setOpen(false);
            setTimeout(() => valueButtonRef.current?.focus(), 0);
        }

        setNeedFocusValue(true);
    }, [onChange, _open]);


    // FOCUS

    const timer = React.useRef<NodeJS.Timeout | undefined>(undefined);

    const handleKeyPress = React.useCallback((e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === 'Enter') {
            e.stopPropagation();
            handleOpen();
        }
    }, [handleOpen]);

    const handleValueButtonFocus = React.useCallback(() => {
        if (timer.current) clearTimeout(timer.current);
        onFocus?.();
    }, [setOpen, onFocus]);

    const handleValueButtonBlur = React.useCallback(() => {
        timer.current = setTimeout(() => {
            setOpen(false);
            onBlur?.();
        }, 0);
    }, [setOpen, onBlur]);


    const handleSelectButtonBlur = React.useCallback(() => {

        const isActiveInside = containerRef.current?.contains(document.activeElement);

        const isValueButtonActive = document.activeElement === valueButtonRef.current?.getElement()

        if (!isActiveInside || isValueButtonActive) {

            setOpen(false);
            onSelectBlur?.();
            setTimeout(() => {
                const isValueButtonActive = document.activeElement === valueButtonRef.current?.getElement();
                if (!isValueButtonActive) {
                    setOpen(false);
                    onBlur?.();
                }
            }, 0);
        }

    }, [setOpen, onSelectBlur, onBlur, valueButtonRef]);

    const handleSelectButtonFocus = React.useCallback(() => {
        if (timer.current) clearTimeout(timer.current);
    }, [setOpen]);


    const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
        let direction = 0;
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            direction = 1;
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            direction = -1
        }

        if (!direction || _open) return;

        if (direction < 0)
            selectButtonsRef.current?.nextValue()
        else
            selectButtonsRef.current?.prevValue()
    }, [selectButtonsRef, _open]);

    const {
        value,
        getValue = defaultGetValue,
        getText = defaultGetText,
        items,
        onValueMouseEnter,
        onValueMouseLeave,
    } = props;

    const [needFocusValueButton, setNeedFocusValue] = React.useState<boolean>(false);

    const handleMouseLeave = React.useCallback(() => {
        if (needFocusValueButton) {
            setNeedFocusValue(false);
            setTimeout(() => valueButtonRef.current?.focus(), 0);

        }
    }, [valueButtonRef, needFocusValueButton]);

    const valueItem = items.find(item => getValue(item) === value);
    return (
        <div
            ref={containerRef}
            className={classNames(className, "bbuutoonn-select-drop", {
                'bbuutoonn-select-drop_open': _open,
            })}
            onMouseLeave={handleMouseLeave}
            onKeyDown={handleKeyDown}
        >
            <Button
                ref={valueButtonRef}
                onMouseEnter={onValueMouseEnter}
                onMouseLeave={onValueMouseLeave}
                className={"bbuutoonn-select-drop__value"}
                onKeyPress={handleKeyPress}
                onBlur={handleValueButtonBlur}
                onFocus={handleValueButtonFocus}
            >
                {valueItem ? getText(valueItem) : (nullText || "null")}
            </Button>
            <SelectButtons
                ref={selectButtonsRef}
                {...props}
                onChange={handleChange}
                onFocus={handleSelectButtonFocus}
                onBlur={handleSelectButtonBlur}
                className={"bbuutoonn-select-drop__items"}
            />
        </div>
    );
});
