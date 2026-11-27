import * as React from "react";
import {Button, ButtonEventData, ButtonImperativeHandlers, ButtonProps} from "../Button";
import classNames from "classnames";
import './ButtonSelect.css';

export interface ButtonSelectEventData extends ButtonEventData {
    selected?: boolean
}

export interface ButtonSelectProps extends ButtonProps {
    selected?: boolean

    onClick?(data?: ButtonSelectEventData): void

    onMouseDown?(data?: ButtonSelectEventData): void

    onMouseUp?(data?: ButtonSelectEventData): void

    onMouseEnter?(data?: ButtonSelectEventData): void

    onMouseLeave?(data?: ButtonSelectEventData): void
}

export type ButtonSelectImperativeHandlers = ButtonImperativeHandlers

export const ButtonSelect = React.forwardRef<ButtonSelectImperativeHandlers, ButtonSelectProps>(function ButtonSelect(_props, ref) {

    const {
        className,
        selected,
        onClick,
        onMouseDown,
        onMouseUp,
        onMouseEnter,
        onMouseLeave,
        disabled,
        value,
        ...props
    } = _props;

    const buttonRef = React.useRef<ButtonImperativeHandlers>(null);

    React.useImperativeHandle(ref, () => ({
        focus: () => {
            if (!disabled) buttonRef.current?.focus();
        },
        blur: () => {
            buttonRef.current?.blur();
        },
        getElement: () => {
            return buttonRef.current?.getElement() ?? null;
        },
        click: (e?: React.MouseEvent<HTMLButtonElement>) => {
            if (!disabled) buttonRef.current?.click(e);
        }
    }), [buttonRef, disabled, value]);


    const handleClick = React.useCallback((data: ButtonEventData) => {
        onClick?.({...data, selected})
    }, [selected, onClick, value]);

    const handleMouseDown = React.useCallback((data: ButtonEventData) => {
        onMouseDown?.({...data, selected})
    }, [selected, onMouseDown]);

    const handleMouseUp = React.useCallback((data: ButtonEventData) => {
        onMouseUp?.({...data, selected})
    }, [selected, onMouseUp]);

    const handleMouseEnter = React.useCallback((data: ButtonEventData) => {
        onMouseEnter?.({...data, selected});
    }, [selected, onMouseEnter]);

    const handleMouseLeave = React.useCallback((data: ButtonEventData) => {
        onMouseLeave?.({...data, selected})
    }, [selected, onMouseLeave]);

    return (
        <Button
            ref={buttonRef}
            {...props}
            value={value}
            disabled={disabled}
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={classNames("bbuutoonn-select", className, {
                ["bbuutoonn-select_selected"]: selected,
            })}/>
    );

});
