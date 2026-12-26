/**
 * Minimal visual-style allowlist for the DOM screenshot clone.
 *
 * modern-screenshot otherwise walks every property of every element's computed
 * style. Chromium exposes ~1,000 properties on modern elements, including
 * hundreds of inherited DSH design tokens (`--dsw-*`), which made a long chat
 * take tens of seconds and exceed the browser's string limit. Passing the
 * allowlist to `includeStyleProperties` avoids reading and serializing all of
 * those unrelated properties in the first place.
 */
const NAMES = `
display position top right bottom left inset-block-start inset-block-end inset-inline-start inset-inline-end
z-index box-sizing float clear vertical-align isolation overflow-x overflow-y overflow-clip-margin clip clip-path
width height min-width min-height max-width max-height inline-size block-size min-inline-size min-block-size max-inline-size max-block-size
aspect-ratio object-fit object-position
margin-top margin-right margin-bottom margin-left margin-block-start margin-block-end margin-inline-start margin-inline-end
padding-top padding-right padding-bottom padding-left padding-block-start padding-block-end padding-inline-start padding-inline-end
row-gap column-gap gap
flex-direction flex-wrap flex-grow flex-shrink flex-basis order align-items align-content align-self
justify-content justify-items justify-self place-content place-items place-self
grid-template-columns grid-template-rows grid-template-areas grid-auto-columns grid-auto-rows grid-auto-flow
grid-column-start grid-column-end grid-row-start grid-row-end grid-column grid-row
border-top-width border-top-style border-top-color border-right-width border-right-style border-right-color
border-bottom-width border-bottom-style border-bottom-color border-left-width border-left-style border-left-color
border-block-start-width border-block-start-style border-block-start-color border-block-end-width border-block-end-style border-block-end-color
border-inline-start-width border-inline-start-style border-inline-start-color border-inline-end-width border-inline-end-style border-inline-end-color
border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius
border-start-start-radius border-start-end-radius border-end-start-radius border-end-end-radius
border-collapse border-spacing table-layout caption-side empty-cells
border-image-source border-image-slice border-image-width border-image-outset border-image-repeat
box-shadow outline-width outline-style outline-color outline-offset
background-color background-image background-attachment background-clip background-origin
background-position-x background-position-y background-size background-repeat background-blend-mode
color opacity
font-family font-size font-weight font-style font-stretch font-kerning font-feature-settings font-variation-settings
font-optical-sizing font-variant-ligatures font-variant-caps font-variant-numeric font-variant-east-asian font-synthesis
line-height letter-spacing word-spacing text-align text-align-last text-indent text-justify text-transform
text-decoration-line text-decoration-style text-decoration-color text-decoration-thickness text-decoration-skip-ink
text-underline-offset text-underline-position text-shadow text-overflow text-rendering text-size-adjust
text-wrap-mode text-wrap-style white-space white-space-collapse word-break overflow-wrap word-wrap hyphens line-break
tab-size direction unicode-bidi writing-mode
-webkit-font-smoothing -webkit-text-fill-color -webkit-text-stroke-color -webkit-text-stroke-width
-webkit-line-clamp -webkit-box-orient -webkit-box-decoration-break box-decoration-break
list-style-type list-style-position list-style-image
transform transform-origin translate rotate scale perspective perspective-origin backface-visibility
filter backdrop-filter mix-blend-mode
mask-image mask-mode mask-repeat mask-position-x mask-position-y mask-size mask-origin mask-clip mask-composite
-webkit-mask-image -webkit-mask-mode -webkit-mask-repeat -webkit-mask-position-x -webkit-mask-position-y
-webkit-mask-size -webkit-mask-origin -webkit-mask-clip -webkit-mask-composite
fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit
stroke-dasharray stroke-dashoffset stop-color stop-opacity vector-effect paint-order shape-rendering
visibility color-scheme zoom
`.trim().split(/\s+/u)

/** De-duplicated CSS property names accepted by modern-screenshot. */
export const CAPTURE_STYLE_PROPERTIES = Object.freeze([...new Set(NAMES)])
