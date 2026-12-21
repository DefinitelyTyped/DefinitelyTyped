// tslint:disable-next-line:no-unnecessary-class

export default class WebGPU {
    static isAvailable(): boolean;
    static isCompatibilityAvailable(): boolean;
    static getStaticAdapter(): unknown;
    static getErrorMessage(): HTMLElement;
}
