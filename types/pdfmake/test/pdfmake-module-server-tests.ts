import pdfMake = require("pdfmake");
import { BufferOptions, CustomTableLayout, TDocumentDefinitions, TFontDictionary } from "pdfmake/interfaces";

const fonts: TFontDictionary = {
    Roboto: {
        normal: "fonts/Roboto-Regular.ttf",
        bold: "fonts/Roboto-Medium.ttf",
        italics: "fonts/Roboto-Italic.ttf",
        bolditalics: "fonts/Roboto-MediumItalic.ttf",
    },
};

pdfMake.addFonts(fonts);

const dd: TDocumentDefinitions = {
    content: "Hello world!",
};

const customTableLayouts: { [key: string]: CustomTableLayout } = {
    customLayout: {
        hLineColor: "red",
        vLineColor: () => "red",
    },
};

pdfMake.addTableLayouts(customTableLayouts);

const options: BufferOptions = {
    fontLayoutCache: true,
    bufferPages: true,
    autoPrint: true,
};

pdfMake.setProgressCallback(progress => console.log("Creating pdf: ", progress * 100, "%..."));

pdfMake.createPdf(dd, options).write("fileName.pdf").then(() => {
    console.log("PDF file written");
});

pdfMake.setUrlAccessPolicy(url => url.startsWith(""));
pdfMake.setLocalAccessPolicy(path => path.startsWith(""));
pdfMake.setUrlAccessPolicy(undefined);
pdfMake.setLocalAccessPolicy(undefined);

pdfMake.createPdf(dd, { unbreakableOverflow: "error" });
// @ts-expect-error
pdfMake.createPdf(dd, { unbreakableOverflow: "invalid" });

pdfMake.setUrlResourceCaching(true);
pdfMake.clearUrlResourceCache();
pdfMake.setUrlResourceConcurrency(2);

pdfMake.registerUrlProtocol("blob");
pdfMake.registerUrlProtocol("asset", async (url, headers, validateUrlAccessPolicy) => {
    validateUrlAccessPolicy(url);
    return { buffer: new Uint8Array(), url };
});
// @ts-expect-error
pdfMake.registerUrlProtocol("asset", async () => ({ buffer: "invalid", url: "" }));
pdfMake.unregisterUrlProtocol("asset");
