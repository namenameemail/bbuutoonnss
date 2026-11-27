import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {SelectDrop, SelectDropProps} from "../SelectDrop";
import {SelectButtonsEventData} from "../SelectButtons";

export interface SelectVideoDeviceProps extends Partial<SelectDropProps> {
    value?: string;
    onSelect?: (value: MediaDeviceInfo) => void
    items?: undefined
}

export const getVideoDevices = async (): Promise<MediaDeviceInfo[]> => {
    const stream = await navigator.mediaDevices.getUserMedia({video: true});
    stream.getTracks().forEach(track => track.stop());

    const deviceInfos = await navigator.mediaDevices.enumerateDevices();
    return deviceInfos.filter((device) => device.kind === "videoinput");
};

export const SelectVideoDevice: React.FC<SelectVideoDeviceProps> = (props) => {

    const {onSelect, value, getText, getValue, ...restProps} = props;

    const [devices, setDevices] = useState<MediaDeviceInfo[]>();

    const getDevices = useCallback(async () => {
        try {
            setDevices(await getVideoDevices());
        } catch {
            setDevices([]);
        }
    }, []);

    useEffect(() => {
        getDevices();
    }, [getDevices]);

    const handleSelectDevice = useCallback((data?: SelectButtonsEventData) => {
        if (!data) return
        onSelect?.(data.value ? data.item : null);
    }, [onSelect]);

    return (
        <SelectDrop
            {...restProps}
            value={value}
            nullAble
            nullText={'-'}
            items={devices || []}
            getValue={getValue || ((device: MediaDeviceInfo) => device.deviceId)}
            getText={getText || ((device: MediaDeviceInfo) => device.label)}
            onChange={handleSelectDevice}
        />
    );
};
