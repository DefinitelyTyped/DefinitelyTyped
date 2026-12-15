import postcss from "postcss";
import url from "postcss-url";

postcss().use(url());

postcss().use(url({ url: "copy", assetsPath: "img", useHash: true }));

postcss().use(url({ url: "inline", encodeType: "base64" }));
postcss().use(url({ url: "inline", encodeType: "encodeURI" }));
postcss().use(url({ url: "inline", encodeType: "encodeURIComponent" }));
// @ts-expect-error
postcss().use(url({ url: "inline", encodeType: "utf8" }));

postcss().use(
    url([
        { filter: "**/assets/copy/*.png", url: "copy", assetsPath: "img", useHash: true },
        { filter: "**/assets/inline/*.svg", url: "inline", optimizeSvgEncode: true },
        { filter: "**/assets/**/*.gif", url: "rebase" },
        { filter: "cdn/**/*", url: asset => `https://cdn.url/${asset.url}` },
    ]),
);

postcss().use(url({ url: (asset) => asset.url }));

postcss().use(url({ url: async (asset) => asset.url }));

postcss().use(url({ url: (asset) => asset.originUrl }));
