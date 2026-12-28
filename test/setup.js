import { GlobalRegistrator } from "@happy-dom/global-registrator";
GlobalRegistrator.register({
  url: "http://localhost/",
  settings: { handleDisabledFileLoadingAsSuccess: true },
});
// Dynamic imports: @testing-library/dom binds `screen` to document at import
// time, so it must load only after happy-dom globals are registered.
const { expect, afterEach } = await import("bun:test");
const matchers = await import("@testing-library/jest-dom/matchers");
const { cleanup } = await import("@testing-library/react");
expect.extend(matchers);
afterEach(() => cleanup());
