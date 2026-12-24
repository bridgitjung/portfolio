// Section headings are written in Capitalized Case but shown in all caps (CSS).
// Some browsers copy the all-caps version, so swap the written case back in on copy.
(function () {
  const HEADINGS = ".cs h2";

  document.addEventListener("copy", (e) => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !e.clipboardData) return;
    const range = sel.getRangeAt(0);
    const caps = [...document.querySelectorAll(HEADINGS)].filter(
      (h) => getComputedStyle(h).textTransform === "uppercase" && sel.containsNode(h, true)
    );
    if (!caps.length) return;

    let text = sel.toString();
    let from = 0;
    caps.forEach((h) => {
      // the part of this heading that is selected, as written in the page
      const r = document.createRange();
      r.selectNodeContents(h);
      if (range.compareBoundaryPoints(Range.START_TO_START, r) > 0) r.setStart(range.startContainer, range.startOffset);
      if (range.compareBoundaryPoints(Range.END_TO_END, r) < 0) r.setEnd(range.endContainer, range.endOffset);
      const written = r.toString();
      if (!written) return;
      const at = text.indexOf(written.toUpperCase(), from);
      if (at === -1) return; // this browser already copied the written case
      text = text.slice(0, at) + written + text.slice(at + written.length);
      from = at + written.length;
    });

    const box = document.createElement("div");
    box.appendChild(range.cloneContents()); // plain markup, so no all-caps style rides along
    e.clipboardData.setData("text/plain", text);
    e.clipboardData.setData("text/html", box.innerHTML);
    e.preventDefault();
  });
})();
