import * as React from "react";
import {useEffect, useRef, useState} from "react";
import cn from 'classnames';
import './BlurEnterNumberInput.css';

export interface BlurEnterInputProps extends Omit<React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, 'onChange'> {
    className?: string
    value: number | undefined
    onChange: (value: number | undefined) => void
    changeOnBlur?: boolean
    changeOnChange?: boolean
    resetOnBlur?: boolean
    changeOnEnter?: boolean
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

    const handleChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value
        setDraft(raw)

        const parsed = parseDraft(raw)

        if (changeOnChange && parsed !== undefined) {
            onChange(parsed)
        }
    }, [changeOnChange, onChange]);

    const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        if (changeOnEnter && e.key === 'Enter') {
            commitDraft(draft)
        }
    }, [commitDraft, changeOnEnter, draft]);

    const handleBlur = React.useCallback(() => {
        isFocusedRef.current = false

        const parsed = parseDraft(draft)
        const valueDraft = valueToDraft(value)

        if (changeOnBlur) {
            if (parsed !== undefined && parsed !== value) {
                onChange(parsed)
            } else if (draft !== valueDraft) {
                setDraft(valueDraft)
            }
        } else if (resetOnBlur) {
            setDraft(valueDraft)
        } else if (draft !== valueDraft) {
            setDraft(valueDraft)
        }

        lastPropValueRef.current = value
    }, [changeOnBlur, resetOnBlur, draft, onChange, value]);

    const handleFocus = React.useCallback(() => {
        isFocusedRef.current = true
    }, []);

    useEffect(() => {
        if (!isFocusedRef.current) {
            const nextDraft = valueToDraft(value)

            if (draft !== nextDraft) {
                setDraft(nextDraft)
            }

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
        }

        lastPropValueRef.current = value
    }, [value, draft]);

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
