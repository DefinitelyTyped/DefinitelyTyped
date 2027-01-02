declare const canvas: HTMLCanvasElement;
declare const pointerEvent: PointerEvent;
declare const mouseEvent: MouseEvent;
declare const unknownValue: unknown;

const style: InkTrailStyle = { color: "#212529", diameter: 3 };

// Optional, to account for browsers without support.
navigator.ink; // $ExpectType Ink | undefined
// @ts-expect-error cannot be used without feature detection.
navigator.ink.requestPresenter();
// Usable once feature-detected.
if (navigator.ink) {
    navigator.ink.requestPresenter(); // $ExpectType Promise<DelegatedInkTrailPresenter>
}
navigator.ink?.requestPresenter(); // $ExpectType Promise<DelegatedInkTrailPresenter> | undefined
// @ts-expect-error read-only.
navigator.ink = undefined;

async function usePresenter(ink: Ink) {
    // $ExpectType Promise<DelegatedInkTrailPresenter>
    ink.requestPresenter();
    const presenter = await ink.requestPresenter({ presentationArea: canvas });
    await ink.requestPresenter({});
    await ink.requestPresenter({ presentationArea: null });
    // @ts-expect-error presentationArea must be an Element.
    await ink.requestPresenter({ presentationArea: "#canvas" });
    // @ts-expect-error removed legacy signature.
    await ink.requestPresenter("delegated-ink-trail", canvas);

    presenter.presentationArea; // $ExpectType Element | null
    // @ts-expect-error presentationArea is read-only.
    presenter.presentationArea = canvas;

    presenter.updateInkTrailStartPoint(pointerEvent, style); // $ExpectType void
    presenter.updateInkTrailStartPoint(pointerEvent.getCoalescedEvents()[0], {
        color: "rgb(0 0 0 / 50%)",
        diameter: 1.5,
    });
    // @ts-expect-error only accepts a PointerEvent.
    presenter.updateInkTrailStartPoint(mouseEvent, style);
    // @ts-expect-error color is required.
    presenter.updateInkTrailStartPoint(pointerEvent, { diameter: 3 });
    // @ts-expect-error diameter is required.
    presenter.updateInkTrailStartPoint(pointerEvent, { color: "red" });
    // @ts-expect-error diameter must be a number.
    presenter.updateInkTrailStartPoint(pointerEvent, { color: "red", diameter: "3px" });
    // @ts-expect-error removed legacy API.
    presenter.setLastRenderedPoint(pointerEvent, style);
}

// The global interface objects support instanceof checks.
if (unknownValue instanceof DelegatedInkTrailPresenter) {
    unknownValue.updateInkTrailStartPoint(pointerEvent, style);
}
if (unknownValue instanceof Ink) {
    unknownValue.requestPresenter(); // $ExpectType Promise<DelegatedInkTrailPresenter>
}

// Typical flow: feature-detect first, then use.
async function requestInkPresenter(area: Element) {
    const ink = area.ownerDocument.defaultView?.navigator.ink;
    if (!ink) return null;
    try {
        return await ink.requestPresenter({ presentationArea: area });
    } catch {
        return null;
    }
}
