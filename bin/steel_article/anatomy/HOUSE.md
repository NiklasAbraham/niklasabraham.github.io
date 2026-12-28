# One style for every moving figure of the steel article

Niklas, 27 December 2026: "its not really one style through and through can we get the animations in this clean anatomy style."

`house.mjs` is binding for every figure. What it fixes, and why the figures will look like one family:

1. **Camera**: azimuth 45, elevation 30, orthographic. A long machine lies along x and may use azimuth 38. Nothing else.
2. **Line**: 0.6 px everywhere, tones hi / mid / lo / faint from the inks. No thicker outlines, no drop shadows, only the soft halo under the base.
3. **Colour**: white paper and navy-grey inks. Hot metal and fire take `heat(T)`; that is the only colour. Water, gas and electricity are ink tints and moving dashes.
4. **Every machine stands on one base plate** on feet, with a ruler strip in metres on the front edge, one engraved label plate, corner screws, and a person 1.75 m tall for scale.
5. **Cutaway**: machines are opened with a clean straight cut facing the viewer; the cut faces are flat, `shade-3` with a `hi` outline, brick lining as fine courses.
6. **Frame**: `frame()` with controls above, stage, hint at the lower left, live readout at the lower right, in the article's mono type. Number, title and caption belong to the article's card.
7. **Words**: no floating labels in the drawing. Parts are named in the readout on hover, tap or keyboard focus, and in the caption. Plain words, no em dashes.
8. **Motion**: calm, from the model, `loop()` for start and stop.
