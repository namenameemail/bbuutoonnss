export interface StringSelectItem {
    value: string
    text: string
}

export function stringOptionsToSelectItems(options: string[]): StringSelectItem[] {
    return options.map(option => ({
        value: option,
        text: option,
    }))
}
