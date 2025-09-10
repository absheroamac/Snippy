// code.js
figma.showUI(__html__, { width: 400, height: 300 });

// Send selected text to UI
figma.on("selectionchange", () => {
  const selection = figma.currentPage.selection[0];
  if (selection && selection.type === "TEXT") {
    figma.ui.postMessage({
      type: "selected-text",
      text: selection.characters,
    });
  }
});

// Listen to UI messages
figma.ui.onmessage = async (msg) => {
  if (msg.type === "replace-text") {
    const selection = figma.currentPage.selection[0];
    if (selection && selection.type === "TEXT") {
      await figma.loadFontAsync(selection.fontName);
      selection.characters = msg.newText;
    }
  }
};
