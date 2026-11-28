import * as React from "react";
import keyboardjs from "keyboardjs";

export interface KeyboardJSTriggerProps {
    keyValue?: string

    codeValue?: string
    withShift?: boolean

    onPress?: (e?: any, name?: any, key?: string, code?: string) => void

    onRelease?: (e?: any, name?: any, key?: string, code?: string) => void

    name?: any

    debug?: boolean;

    withInputs?: boolean
}

export enum NodeType {
    Input = 'INPUT',
    Textarea = 'TEXTAREA',
}

const deferredKeys = new Set(['Unidentified', 'Process', 'Dead'])

function isTextField(target: EventTarget | null) {
    const name = target instanceof Element ? target.nodeName : ''
    return name === NodeType.Input || name === NodeType.Textarea
}

function isCharacterKey(key: unknown) {
    return typeof key === 'string' && Array.from(key).length === 1
}


export class KeyboardJSTrigger extends React.PureComponent<KeyboardJSTriggerProps> {

    keydownFieldKey = ''
    fieldShift = false

    textFieldWatched() {
        const {withInputs, codeValue} = this.props
        return Boolean(withInputs) && !codeValue
    }

    emitFieldKey(key: string, target: EventTarget | null, shiftKey: boolean) {
        const {keyValue, withShift, onPress, name, codeValue} = this.props
        if (keyValue && key !== keyValue) return
        if (withShift && !shiftKey) return
        onPress?.({key, target, shiftKey, preventRepeat() {}}, name, keyValue, codeValue)
    }

    handleFieldKeyDown = (event: KeyboardEvent) => {
        if (!this.textFieldWatched() || !isTextField(event.target)) return
        this.fieldShift = event.shiftKey
        this.keydownFieldKey = ''
        if (event.repeat) return
        if (isCharacterKey(event.key) && !deferredKeys.has(event.key)) {
            this.keydownFieldKey = event.key
            this.emitFieldKey(event.key, event.target, event.shiftKey)
            return
        }
        if (!deferredKeys.has(event.key)) {
            this.emitFieldKey(event.key, event.target, event.shiftKey)
        }
    }

    handleBeforeInput = (event: InputEvent) => {
        if (!this.textFieldWatched() || !isTextField(event.target)) return
        if (event.inputType !== 'insertText' && event.inputType !== 'insertCompositionText') return
        const key = event.data || ''
        if (!isCharacterKey(key)) return
        if (key === this.keydownFieldKey) {
            this.keydownFieldKey = ''
            return
        }
        this.emitFieldKey(key, event.target, this.fieldShift)
    }

    handlePress = (e: any) => {
        if (this.textFieldWatched() && isTextField(e.target)) return

        e.preventRepeat();
        const {keyValue, codeValue, withShift, withInputs} = this.props;

        if (keyValue && e.key !== keyValue) {
            return;
        }
        if (withShift && !e.shiftKey) {
            return;
        }
        if (e.target?.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        const {onPress, name} = this.props;
        onPress?.(e, name, keyValue, codeValue);
    };

    handleRelease = (e: any) => {
        const {keyValue, codeValue, withShift, withInputs} = this.props;

        if (keyValue && e.key !== keyValue) {
            return;
        }
        if (withShift && !e.shiftKey) {
            return;
        }
        if (e.target?.nodeName === NodeType.Input && !withInputs) {
            return;
        }

        const {onRelease, name} = this.props;
        onRelease?.(e, name, keyValue, codeValue);
    };

    componentDidMount() {
        const {codeValue} = this.props;


        keyboardjs.bind(codeValue || '', this.handlePress, this.handleRelease)
        document.addEventListener('keydown', this.handleFieldKeyDown, true)
        document.addEventListener('beforeinput', this.handleBeforeInput, true)
    }

    componentDidUpdate(prevProps: KeyboardJSTriggerProps) {
        const {codeValue} = this.props;
        const prevCode = prevProps.codeValue;

        if (prevCode !== codeValue) {
            // if (prevCode) {
            keyboardjs.unbind(prevCode  || '', this.handlePress, this.handleRelease);
            // }

            // if (codeValue) {
            keyboardjs.bind(codeValue  || '', this.handlePress, this.handleRelease);
            // }
        }
    }


    componentWillUnmount() {
        keyboardjs.unbind(this.props.codeValue || '', this.handlePress, this.handleRelease);
        document.removeEventListener('keydown', this.handleFieldKeyDown, true)
        document.removeEventListener('beforeinput', this.handleBeforeInput, true)
    }

    render() {
        return <></>;
    }
}
