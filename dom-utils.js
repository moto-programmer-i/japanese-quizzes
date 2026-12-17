/**
 * 
 * @param {HTMLElement} element 
 * @param {boolean} visible 
 * @returns visible
 */
export function setVisibility(element, visible) {
    element.style.visibility = visible ? "visible" : "hidden";
    return visible;
}

/**
 * 
 * @param {HTMLElement} element 
 * @param {boolean} visible 
 * @returns visible
 */
export function setDisplay(element, visible) {
    element.style.display = visible ? "block" : "none";
    return visible;
}

/**
 * 
 * @param {HTMLElement} parent 
 * @param {string} tagName 
 * @returns 作成した子要素
 */
export function createChild(parent, tagName) {
    const child = document.createElement(tagName);
    parent.appendChild(child);
    return child;
}

/**
 * 子要素を全て削除
 * @param {HTMLElement} parent 
 */
export function clearChildren(parent) {
    while(parent.lastElementChild) {
        parent.lastElementChild.remove();
    }
}
