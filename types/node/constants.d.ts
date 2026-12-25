declare module "node:constants" {
    /**
     * @deprecated The `node:constants` module is deprecated. Use the `constants` property
     * exposed by the relevant module instead, such as `fs.constants` or `os.constants`.
     */
    const constants:
        & typeof import("node:os").constants.dlopen
        & typeof import("node:os").constants.errno
        & typeof import("node:os").constants.priority
        & typeof import("node:os").constants.signals
        & typeof import("node:fs").constants
        & typeof import("node:crypto").constants;
    export = constants;
}
declare module "constants" {
    import constants = require("node:constants");
    export = constants;
}
