/** The arapia address that adds a job: the web's share target (/import), which lands on the add-job page with the
 * link filled in and logs job_import_via {via: "extension"}. Only a web page's address is sent; anything else
 * (chrome://, file://, a blank tab) gives null. */
export function importUrl(pageUrl) {
    let u;
    try {
        u = new URL(pageUrl);
    } catch {
        return null;
    }
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return "https://www.arapia.pro/import?via=extension&url=" + encodeURIComponent(u.href);
}
