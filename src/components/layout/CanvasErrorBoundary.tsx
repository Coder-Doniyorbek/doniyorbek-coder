import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

// 3D sahnada xato bo'lsa (masalan, telefonda WebGL ishlamasa),
// butun sayt yiqilmasin — faqat shu qism o'rniga fallback ko'rsatiladi.
class CanvasErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D sahna yuklanmadi:", error);
  }

  render() {
    return this.state.hasError ? this.props.fallback ?? null : this.props.children;
  }
}

export default CanvasErrorBoundary;
