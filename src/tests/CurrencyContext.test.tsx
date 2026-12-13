// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import CurrencyProvider, { useCurrency } from "../contexts/CurrencyContext";

beforeEach(() => {
    const store = {}
    vi.stubGlobal("localStorage", {
        getItem: (key) => store[key] ?? null,
        setItem: (key, value) => { store[key] = value; },
        clear: () => { for (const k in store) delete store[k]; },
    })
})

function wrapper({ children }) {
    return <CurrencyProvider>{children}</CurrencyProvider>
}

describe("CurrencyContext - formatCur", () => {
    it("defaults to pkr and formats with Rs", () => {
        const { result } = renderHook(() => useCurrency(), { wrapper })
        expect(result.current.currency).toBe("pkr")
        expect(result.current.formatCur(100)).toContain("27,600")
    })

    it("toggles to usd and formats with $", () => {
        const { result } = renderHook(() => useCurrency(), { wrapper })
        act(() => result.current.toggleCurrency())
        expect(result.current.currency).toBe("usd")
        expect(result.current.formatCur(10)).toContain("$10.00")
    })
})