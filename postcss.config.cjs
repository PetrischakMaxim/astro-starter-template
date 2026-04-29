const purgecss = require("@fullhuman/postcss-purgecss");

const isProduction = process.env.NODE_ENV === "production";

const safelist = {
    standard: [
        "is-active",
        "overflow-hidden",
        "active",
        "show",
        "collapsed",
        "collapsing",
        "modal",
        "fade",
        "open",
        "close",
    ],
    deep: [
        /^fa-/,
        /^fab$/,
        /^far$/,
        /^fas$/,
        /^fa$/,
        /^slick-/,
        /^aos-/,
        /^pika-/,
        /^CloudBeds/,
        /^widget/,
        /^widgetHotels/,
        /^vertical-widget$/,
        /^horizontal-widget$/,
        /^date$/,
        /^date_mobile$/,
        /^widget_hide$/,
        /^acessa_/,
        /^acessa_widget_block$/,
        /^submit_link$/,
        /^hover[123]$/,
        /^cb-/,
        /^is-/,
        /^cloudbeds-/,
        /^easy-cloudbeds$/,
        /^booking-(image|content)-col$/,
    ],
    greedy: [
        /data-astro-cid-/,
        /cloudbeds-widget-shell/,
        /CloudBedsWidget/,
        /widgetHotels/,
        /widgetHotelsInputText/,
        /vertical-widget/,
        /horizontal-widget/,
        /date_mobile/,
        /widget_hide/,
        /acessa_widget_block/,
        /booking-/,
        /smoobu-/,
        /popup-/,
    ],
};

module.exports = {
    plugins: [
        ...(isProduction
            ? [
                purgecss({
                    content: [
                        "./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx,mjs,cjs,json}",
                        "./public/**/*.html",
                    ],
                    defaultExtractor: (content) =>
                        content.match(/[\w-/:.%]+(?<!:)/g) || [],
                    safelist,
                    fontFace: false,
                    keyframes: false,
                    variables: false,
                }),
            ]
            : []),
    ],
};
