import "@testing-library/jest-dom/vitest"

// jsdom은 Radix UI(Select 등)가 사용하는 일부 브라우저 API를 구현하지 않아
// 테스트 환경에서 팝업이 열리지 않는 문제가 있다. 최소한의 폴리필로 보완한다.
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = () => false
}
if (!Element.prototype.setPointerCapture) {
  Element.prototype.setPointerCapture = () => {}
}
if (!Element.prototype.releasePointerCapture) {
  Element.prototype.releasePointerCapture = () => {}
}
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}
if (!window.ResizeObserver) {
  window.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}
