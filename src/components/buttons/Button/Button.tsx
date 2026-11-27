import * as React from "react";
import classNames from "classnames";
import "./Button.css";

type ButtonDomEvent = React.SyntheticEvent<HTMLButtonElement>

export interface ButtonEventData {
    value: unknown
    name?: string
    e?: ButtonDomEvent
    data?: unknown
}

type ButtonPropHandlers = 'onClick' | 'onDoubleClick' | 'onMouseEnter' | 'onMouseLeave' | 'onMouseDown' | 'onMouseUp' | 'onMouseMove' | 'onBlur' | 'onFocus' | 'value'

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, ButtonPropHandlers> {
    onClick?(data?: ButtonEventData): void

    onDoubleClick?(data?: ButtonEventData): void

    onMouseEnter?(data?: ButtonEventData): void

    onMouseLeave?(data?: ButtonEventData): void

    onMouseDown?(data?: ButtonEventData): void

    onMouseUp?(data?: ButtonEventData): void

    onMouseMove?(data?: ButtonEventData): void

    onBlur?(data?: ButtonEventData): void

    onFocus?(data?: ButtonEventData): void

    value?: unknown
    data?: unknown

    width?: number
    height?: number
    autofocus?: boolean
    autoblur?: boolean

    pressed?: boolean
}

export interface ButtonImperativeHandlers {
    focus(): void

    blur(): void

    getElement(): HTMLButtonElement | null

    click(e?: React.MouseEvent<HTMLButtonElement>): void
}

export const Button = React.forwardRef<ButtonImperativeHandlers, ButtonProps>(function Button(props, ref) {

    const {
        children,
        height,
        onClick,
        onDoubleClick,
        onMouseEnter,
        onMouseLeave,
        onMouseDown,
        onMouseUp,
        onMouseMove,
        onBlur,
        onFocus,
        disabled,
        width,
        className,
        value,
        name,
        data,
        pressed,
        autofocus,
        autoblur,
        ...otherProps
    } = props;

    const buttonRef = React.useRef<HTMLButtonElement>(null);

    const getButtonEventData = React.useCallback((e?: ButtonDomEvent): ButtonEventData => {
        return {
            value, name, data, e
        }
    }, [value, name, data]);

    const handleClick = React.useCallback((e?: React.MouseEvent<HTMLButtonElement>) => {

        onClick?.(getButtonEventData(e))

        buttonRef.current?.focus();
    }, [onClick, getButtonEventData, buttonRef]);

    const handleDoubleClick = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        onDoubleClick?.(getButtonEventData(e))
    }, [onDoubleClick, getButtonEventData]);

    const handleMouseEnter = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autofocus)
            buttonRef.current?.focus();

        onMouseEnter?.(getButtonEventData(e));

    }, [disabled, onMouseEnter, getButtonEventData, autofocus]);

    const handleMove = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autofocus && document.activeElement !== buttonRef.current)
            buttonRef.current?.focus();

        onMouseMove?.(getButtonEventData(e));

    }, [disabled, onMouseMove, getButtonEventData, autofocus]);

    const handleMouseLeave = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;

        if (autoblur)
            buttonRef.current?.blur();

        onMouseLeave?.(getButtonEventData(e));

    }, [disabled, onMouseLeave, getButtonEventData, autoblur]);

    const handleUp = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => !disabled && onMouseUp?.(getButtonEventData(e)),
        [disabled, onMouseUp, getButtonEventData]);

    const handleDown = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => !disabled && onMouseDown?.(getButtonEventData(e)),
        [disabled, onMouseDown, getButtonEventData]);

    const handleBlur = React.useCallback(
        (e: React.FocusEvent<HTMLButtonElement>) => !disabled && onBlur?.(getButtonEventData(e)),
        [disabled, onBlur, getButtonEventData]);

    const handleFocus = React.useCallback(
        (e: React.FocusEvent<HTMLButtonElement>) => !disabled && onFocus?.(getButtonEventData(e)),
        [disabled, onFocus, getButtonEventData]);

    const style = React.useMemo(() => ({width, height}), [width, height]);

    React.useImperativeHandle(ref, () => ({
        focus: () => {
            buttonRef.current?.focus();
        },
        blur: () => {
            buttonRef.current?.blur();
        },
        getElement: () => {
            return buttonRef.current
        },
        click: (e?: React.MouseEvent<HTMLButtonElement>) => {
            if (disabled) return;

            return handleClick(e)
        }
    }), [buttonRef, handleClick, disabled]);

    return (
        <button
            ref={buttonRef}
            className={classNames("bbuutoonn", className, {
                ["bbuutoonn_pressed"]: pressed,
            })}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleUp}
            onMouseDown={handleDown}
            onMouseMove={handleMove}
            onBlur={handleBlur}
            onFocus={handleFocus}
            style={style}
            disabled={disabled}
            {...otherProps}
        >
            {children}
        </button>
    );
});
