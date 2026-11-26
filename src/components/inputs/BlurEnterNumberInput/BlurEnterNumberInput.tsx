import * as React from "react";
import {useEffect, useRef, useState} from "react";
import cn from 'classnames';
import './BlurEnterNumberInput.css';

export type NumberInputDebugHandler = (meta: Record<string, unknown>) => void

export interface BlurEnterInputProps extends Omit<React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, 'onChange'> {
    className?: string
    value: number | undefined
    onChange: (value: number | undefined) => void
    changeOnBlur?: boolean
    changeOnChange?: boolean
    resetOnBlur?: boolean
    changeOnEnter?: boolean
    onDebug?: NumberInputDebugHandler
}

function valueToDraft(value: number | undefined): string {
    return typeof value === 'number' && Number.isFinite(value) ? String(value) : ''
}

function parseDraft(draft: string): number | undefined {
    if (draft === '' || draft === '-') {
        return undefined
    }

    const parsed = Number(draft)

    return Number.isFinite(parsed) ? parsed : undefined
}

export function BlurEnterNumberInput(props: BlurEnterInputProps) {

    const {
        className,
        value,
        onChange,
        changeOnBlur,
        changeOnChange,
        resetOnBlur,
        changeOnEnter,
        onDebug,
        ...restProps
    } = props;

    const [draft, setDraft] = useState(() => valueToDraft(value));
    const isFocusedRef = useRef(false);
    const lastPropValueRef = useRef(value);

    const commitDraft = React.useCallback((nextDraft: string) => {
        const parsed = parseDraft(nextDraft)

        if (parsed !== undefined) {
            onChange(parsed)
        }
    }, [onChange]);

    const handleChange = React.useCallback((e) => {
        const raw = e.target.value
        setDraft(raw)

        const parsed = parseDraft(raw)

        onDebug?.({
            event: 'change',
            draft: raw,
            parsed,
            value,
            changeOnChange,
            focused: isFocusedRef.current,
        })

        if (changeOnChange && parsed !== undefined) {
            onChange(parsed)
        }
    }, [changeOnChange, onChange, onDebug, value]);

    const handleKeyDown = React.useCallback((e) => {
        if (changeOnEnter && e.key === 'Enter') {
            onDebug?.({
                event: 'enter',
                draft,
                parsed: parseDraft(draft),
                value,
            })
            commitDraft(draft)
        }
    }, [commitDraft, changeOnEnter, draft, onDebug, value]);

    const handleBlur = React.useCallback(() => {
        isFocusedRef.current = false

        const parsed = parseDraft(draft)
        const valueDraft = valueToDraft(value)
        let action = 'noop'

        if (changeOnBlur) {
            if (parsed !== undefined && parsed !== value) {
                onChange(parsed)
                action = 'commit'
            } else if (draft !== valueDraft) {
                setDraft(valueDraft)
                action = 'sync-to-value'
            }
        } else if (resetOnBlur) {
            setDraft(valueDraft)
            action = 'reset'
        } else if (draft !== valueDraft) {
            setDraft(valueDraft)
            action = 'sync-to-value'
        }

        onDebug?.({
            event: 'blur',
            draft,
            parsed,
            value,
            action,
            changeOnBlur,
            resetOnBlur,
            focused: false,
        })

        lastPropValueRef.current = value
    }, [changeOnBlur, resetOnBlur, commitDraft, draft, onChange, onDebug, value]);

    const handleFocus = React.useCallback(() => {
        isFocusedRef.current = true

        onDebug?.({
            event: 'focus',
            draft,
            value,
            focused: true,
        })
    }, [draft, onDebug, value]);

    useEffect(() => {
        if (!isFocusedRef.current) {
            const nextDraft = valueToDraft(value)

            if (draft !== nextDraft) {
                setDraft(nextDraft)
            }

            onDebug?.({
                event: 'value-sync',
                reason: 'unfocused',
                draft: nextDraft,
                value,
                previousValue: lastPropValueRef.current,
                focused: false,
            })
            lastPropValueRef.current = value
            return
        }

        const previousPropValue = lastPropValueRef.current
        const parsedDraft = parseDraft(draft)
        const draftMatchesPreviousProp =
            parsedDraft === previousPropValue
            || draft === valueToDraft(previousPropValue)

        if (draftMatchesPreviousProp) {
            const nextDraft = valueToDraft(value)

            if (draft !== nextDraft) {
                setDraft(nextDraft)
            }

            onDebug?.({
                event: 'value-sync',
                reason: 'external-while-focused',
                draft: nextDraft,
                value,
                previousValue: previousPropValue,
                focused: true,
            })
        }

        lastPropValueRef.current = value
    }, [value, draft, onDebug]);

    return (
        <input
            className={cn('blur-text-input', className)}
            value={draft}
            type={'number'}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...restProps}
        />
    );
}
