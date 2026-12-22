/**
 * Make an image address safe to place inside `url("...")` in the block CSS.
 *
 * The shared CSS minifier splits declarations at every ";", so a raw ";" in the
 * address cuts the rule and leaves the quote open, and the browser then drops
 * every rule after it. A raw `"` would close the string early the same way.
 *
 * In a data: URL the ";" sits in the header (";base64"), which the browser does
 * not percent-decode, so it is written as a CSS escape the browser turns back
 * into ";". Everywhere else it is percent-encoded.
 */
export const cssUrl = (url) => {
    const value = String(url).replace(/"/g, "%22");
    if (/^\s*data:/i.test(value)) {
        return value.replace(/;/g, "\\00003b");
    }
    return value.replace(/;/g, "%3B");
};
