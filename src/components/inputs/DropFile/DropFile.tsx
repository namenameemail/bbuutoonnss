import React, { Component } from 'react';
import cn from 'classnames';
import './DropFile.css';

export interface DropFileProps {
    children?: React.ReactNode
    className?: string
    onDrop?(files: FileList): void
}
export interface DropFileState {

    drag: boolean
}

export class DropFile extends Component<DropFileProps, DropFileState> {

    dropRef = React.createRef<HTMLDivElement>();
    dragCounter = 0;

    constructor(props: DropFileProps) {
        super(props);

        this.state = {
            drag: false
        }
    }

    handleDrag = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
    }
    handleDragIn = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        this.dragCounter++
        if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
            this.setState({drag: true})
        }
    }
    handleDragOut = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        this.dragCounter--
        if (this.dragCounter === 0) {
            this.setState({drag: false})
        }
    }
    handleDrop = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        this.setState({drag: false})
        if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
            this.props.onDrop?.(e.dataTransfer.files)
            e.dataTransfer.clearData()
            this.dragCounter = 0
        }
    }
    componentDidMount() {
        const div = this.dropRef.current
        if (!div) return
        div.addEventListener('dragenter', this.handleDragIn)
        div.addEventListener('dragleave', this.handleDragOut)
        div.addEventListener('dragover', this.handleDrag)
        div.addEventListener('drop', this.handleDrop)
    }
    componentWillUnmount() {
        const div = this.dropRef.current
        if (!div) return
        div.removeEventListener('dragenter', this.handleDragIn)
        div.removeEventListener('dragleave', this.handleDragOut)
        div.removeEventListener('dragover', this.handleDrag)
        div.removeEventListener('drop', this.handleDrop)
    }
    render() {
        return (
            <div
                className={cn('drag-n-drop', this.props.className)}
                ref={this.dropRef}
            >
                {this.state.drag &&
                    <div className={'drag-n-drop-overlay'}>

                    </div>
                }
                {this.props.children}
            </div>
        )
    }
}
