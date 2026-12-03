import assert from "node:assert/strict";
import { test } from "node:test";

import { importUrl } from "./import-url.js";

test("a job ad's address becomes the arapia import link", () => {
    assert.equal(
        importUrl("https://job.jobnet.dk/CV/FindWork/Details/123?x=1&y=2"),
        "https://www.arapia.pro/import?via=extension&url=https%3A%2F%2Fjob.jobnet.dk%2FCV%2FFindWork%2FDetails%2F123%3Fx%3D1%26y%3D2",
    );
});

test("only web pages are sent", () => {
    for (const u of ["chrome://newtab/", "file:///Users/x/cv.pdf", "about:blank", "", undefined, "javascript:alert(1)"]) {
        assert.equal(importUrl(u), null, String(u));
    }
});
