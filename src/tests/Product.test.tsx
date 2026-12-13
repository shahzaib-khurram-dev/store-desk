// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Product from "../components/Product";

const mockHandleCart = vi.fn()

vi.mock("../contexts/CartContext", () => ({
    useCart: () => ({
        handleCart: mockHandleCart,
    }),
}))

vi.mock("../contexts/CurrencyContext", () => ({
    useCurrency: () => ({
        formatCur: (price: number) => `$${price}`,
    }),
}))

const product = {
    id: 1,
    image: "product.jpg",
    title: "Test Product",
    category: "electronics",
    price: 100,
    rating: 4.5,
    cart: [],
    setCart: vi.fn(),
}

afterEach(() => {
    cleanup();
    vi.clearAllMocks()
})

describe("Product Component", () => {
    it("renders product details correctly", () => {
        render(<Product {...product} />)

        expect(screen.getByText("Test Product")).toBeInTheDocument()
        expect(screen.getByText("electronics")).toBeInTheDocument()
        expect(screen.getByText("$100")).toBeInTheDocument()
        expect(screen.getByText("4.5")).toBeInTheDocument()
    })

    it("renders product image correctly", () => {
        render(<Product {...product} />)

        const image = screen.getByAltText("Test Product")

        expect(image).toBeInTheDocument();
        expect(image).toHaveAttribute("src", "product.jpg")
    })

    it("renders Add to Cart button", () => {
        render(<Product {...product} />)

        expect(
            screen.getByRole("button", { name: /add to cart/i })
        ).toBeInTheDocument();
    })

    it("calls handleCart when Add to Cart is clicked", () => {
        render(<Product {...product} />)

        fireEvent.click(
            screen.getByRole("button", { name: /add to cart/i })
        )

        expect(mockHandleCart).toHaveBeenCalledTimes(1);
        expect(mockHandleCart).toHaveBeenCalledWith(
            expect.any(Object),
            1,
            1
        )
    })
})