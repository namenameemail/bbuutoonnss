import * as React from "react";
import './inputFile.css';
import cn from 'classnames'

export interface FileProps {
    onChange?(files: FileList | null): void

    name: string
    className?: string
    children: string

    autofocus?: boolean
    autoblur?: boolean

    onMouseEnter?(e: React.MouseEvent<HTMLDivElement>): void
    onMouseMove?(e: React.MouseEvent<HTMLDivElement>): void
    onMouseLeave?(e: React.MouseEvent<HTMLDivElement>): void
}

export class File extends React.PureComponent<FileProps> {

    inputRef = React.createRef<HTMLInputElement>();

    handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange?.(e.target.files);
        if (this.inputRef.current) {
            this.inputRef.current.value = '';
        }
    };


    handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {

        const { autofocus, onMouseEnter } = this.props;
        if (autofocus)
            this.inputRef.current?.focus();

        onMouseEnter?.(e);

    }

    handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { autofocus, onMouseMove } = this.props;
        if (autofocus && document.activeElement !== this.inputRef.current)
            this.inputRef.current?.focus();

        onMouseMove?.(e);

    }

    handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const { autoblur, onMouseLeave } = this.props;
        if (autoblur)
            this.inputRef.current?.blur();

        onMouseLeave?.(e);

    }

    render() {
        const {name, children, className} = this.props;
        return (
            <div
                className={cn('input-file', className)}
                onMouseEnter={this.handleMouseEnter}
                onMouseMove={this.handleMove}
                onMouseLeave={this.handleMouseLeave}
            >
                <input
                    type="file"
                    name={name}
                    id={name}
                    ref={this.inputRef}
                    onChange={this.handleFile}/>
                <label htmlFor={name}>{children}</label>
            </div>
        );
    }
}
