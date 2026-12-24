import React, { Suspense, lazy } from "react";

// Lazy-load each seasonal theme so only the active occasion is downloaded
const Snowfall = lazy(() => import("./Snowfall"));
const ChristmasDecorations = lazy(() => import("./ChristmasDecorations"));
const SnowmanCharacter = lazy(() => import("./SnowmanCharacter"));
const SantaCharacter = lazy(() => import("./SantaCharacter"));
const NewYearEffects = lazy(() => import("./NewYearEffects"));
const ValentineEffects = lazy(() => import("./ValentineEffects"));
const EasterEffects = lazy(() => import("./EasterEffects"));
const SinhalaTamilNewYearEffects = lazy(
  () => import("./SinhalaTamilNewYearEffects"),
);
const VesakEffects = lazy(() => import("./VesakEffects"));
const HalloweenEffects = lazy(() => import("./HalloweenEffects"));

/**
 * SeasonalOverlay
 * Pure dispatcher that mounts the active season's visual & interactive layers.
 * Wrapped in Suspense so inactive seasons incur zero runtime cost.
 */
const SeasonalOverlay = ({ season, reducedMotion, onRequestGreeting }) => {
  if (!season) return null;

  return (
    <Suspense fallback={null}>
      <div
        className="pointer-events-none"
        data-seasonal-theme={season.id}
        aria-live="off"
      >
        {season.id === "christmas" && (
          <>
            <Snowfall reducedMotion={reducedMotion} />
            <ChristmasDecorations reducedMotion={reducedMotion} />
            <SnowmanCharacter reducedMotion={reducedMotion} />
            <SantaCharacter
              reducedMotion={reducedMotion}
              onClick={onRequestGreeting}
            />
          </>
        )}

        {season.id === "newyear" && (
          <NewYearEffects reducedMotion={reducedMotion} />
        )}

        {season.id === "valentine" && (
          <ValentineEffects reducedMotion={reducedMotion} />
        )}

        {season.id === "easter" && (
          <EasterEffects reducedMotion={reducedMotion} />
        )}

        {season.id === "sinhalaTamilNewYear" && (
          <SinhalaTamilNewYearEffects reducedMotion={reducedMotion} />
        )}

        {season.id === "vesak" && (
          <VesakEffects reducedMotion={reducedMotion} />
        )}

        {season.id === "halloween" && (
          <HalloweenEffects reducedMotion={reducedMotion} />
        )}
      </div>
    </Suspense>
  );
};

export default SeasonalOverlay;
