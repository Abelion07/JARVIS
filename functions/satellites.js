const container = document.getElementById("globe-viz");

if (!container) {
  throw new Error("#globe-viz element not found");
}

function getGlobeSize() {
  if (window.innerWidth <= 480) {
    return 220;
  }

  if (window.innerWidth <= 768) {
    return 260;
  }

  if (window.innerWidth <= 1024) {
    return 300;
  }

  return 340;
}

const initialSize = getGlobeSize();

const globe = Globe()(container)
  .globeImageUrl("//unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
  .backgroundColor("rgba(0,0,0,0)")
  .width(initialSize)
  .height(initialSize);

// Position the view to show Europe
globe.pointOfView({ lat: 50, lng: 10, altitude: 2.5 }, 1000);

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.8;
globe.atmosphereColor("#00f2ff");
globe.atmosphereAltitude(0.12);

window.addEventListener("resize", () => {
  const size = getGlobeSize();
  globe.width(size).height(size);
});
