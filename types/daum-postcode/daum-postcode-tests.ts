const div = document.createElement("div");

new daum.Postcode({}).embed(div, { autoClose: true, q: "강남역" });
new daum.Postcode({}).open({
    autoClose: true,
    left: 0,
    top: 0,
    popupKey: "_blank",
    popupTitle: "Kakao Postcode Service",
    q: "강남역",
});
new window.daum.Postcode({}).embed(div);
new window.daum.Postcode({}).embed();
new window.daum.Postcode({}).open();
new daum.Postcode({ oncomplete: null, theme: null }).open();
new daum.Postcode({ autoMapping: false, width: "100%", height: "100%" }).embed(div);

const theme: daum.PostcodeTheme = {
    bgColor: "#ECECEC",
    contentBgColor: "#FFFFFF",
    emphTextColor: "#008BD3",
    outlineColor: "#008BD3",
    pageBgColor: "#FAFAFA",
    postcodeTextColor: "#FA4256",
    queryTextColor: "#222222",
    searchBgColor: "#FFFFFF",
    textColor: "#333333",
};

new daum.Postcode({
    alwaysShowEngAddr: false,
    animation: false,
    autoMappingJibun: true,
    autoMappingRoad: true,
    focusInput: true,
    height: 500,
    hideEngBtn: false,
    hideMapBtn: false,
    maxSuggestItems: 10,
    minWidth: 300,
    onclose(state) {
        state; // $ExpectType PostcodeState
    },
    oncomplete(data) {
        data.autoJibunAddress; // $ExpectType string
        data.autoRoadAddress; // $ExpectType string
        data.hname; // $ExpectType string
    },
    onresize(size) {
        size.width; // $ExpectType number
        size.height; // $ExpectType number
    },
    onsearch(data) {
        data.q; // $ExpectType string
        data.count; // $ExpectType number
    },
    pleaseReadGuide: 0,
    pleaseReadGuideTimer: 1.5,
    shorthand: true,
    showHNameGuide: true,
    showHNameGuideDetail: false,
    showMoreHName: false,
    submitMode: true,
    theme,
    useBannerLink: true,
    width: 500,
});

// @ts-expect-error
new daum.Postcode();
// @ts-expect-error
new daum.Postcode({ autoMapping: "false" });
// @ts-expect-error
new daum.Postcode({ showHNameGuide: 1 });
// @ts-expect-error
new daum.Postcode({ showHNameGuideDetail: "true" });
// @ts-expect-error
new daum.Postcode({ oncomplete: false });
