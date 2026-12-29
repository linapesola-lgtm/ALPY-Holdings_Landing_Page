// Loads the "Areas of work" picture only when the visitor scrolls near it.
(function () {
  var picture = document.querySelector(".areas-picture");
  if (!picture) return;

  function load() {
    picture.querySelectorAll("source").forEach(function (source) {
      source.srcset = source.dataset.srcset;
    });
    var img = picture.querySelector("img");
    img.src = img.dataset.src;
  }

  if (!("IntersectionObserver" in window)) return load();

  new IntersectionObserver(function (entries, observer) {
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    observer.disconnect();
    load();
  }, { rootMargin: "400px 0px" }).observe(picture);
})();
