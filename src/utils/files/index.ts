
export const saveFile = (filename: string, dataURL: string) => {
    const link = document.createElement("a");
    document.body.appendChild(link);
    link.href = dataURL;
    link.download = filename;
    link.click();
    document.body.removeChild(link);
};

export const saveJson = (filename, obj) => {

    const dataURL = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(obj));

    saveFile(`${filename}.json`, dataURL);
};

export const readImageFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            var img = new Image();
            img.onload = () => {
                resolve(img);
            };
            img.onerror = reject;
            img.src = event.target.result as string;
        };
        if (file) {
            reader.readAsDataURL(file);
        } else {
            reject();
        }
    });
};


export const readFileBlob = async (file: Blob): Promise<Blob> => {
    if (!file) {
        throw new Error('No file');
    }

    const buffer = await file.arrayBuffer();
    return new Blob([buffer], { type: file.type });
};