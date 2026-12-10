import { RadioButtonUnchecked } from "@mui/icons-material";
import { createContext, useContext, useState } from "react";

const CheckoutContext = createContext(null)

export default function CheckoutProvider({ children }) {
    const [error, setError] = useState(null)
    const [details, setDetails] = useState(JSON.parse(localStorage.getItem('details')))

    const rules = {
        firstName: [
            { required: true, error: 'First Name cannot be empty' },
            { minLength: 2, error: 'min length is 2 chars' },
            { maxLength: 20, error: 'max length is 2 chars' }
        ],
        lastName: [
            { required: true, error: 'Last Name cannot be empty' },
            { minLength: 2, error: 'min length is 2 chars' },
            { maxLength: 20, error: 'max length is 2 chars' }
        ],
        email: [
            { required: true, error: 'email cannot be empty' },
            { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9._]+\.[a-zA-Z]{2,}$/, error: 'Invalid Email' }
        ],
        phone: [
            { required: true, error: 'Phone Number is required' },
            { pattern: /^\+?\d{9,15}$/, error: 'Invalid Phone Number' }
        ],
        address: [
            { required: true, error: 'Address cannot be empty' },
            { minLength: 5, error: 'min length is 5 chars' }
        ],
        city: [
            { required: true, error: 'Address cannot be empty' },
            { minLength: 5, error: 'min length is 5 chars' }
        ],
        state: [
            { required: true, error: 'Address cannot be empty' },
            { minLength: 2, error: 'min length is 2 chars' }
        ],
        zip: [
            { required: true, error: 'Address cannot be empty' },
            { pattern: /^\d{5}$/, error: 'Incorrect zip code' }
        ],
        country: [
            { required: true, error: 'Address cannot be empty' },
            { minLength: 2, error: 'min length is 2 chars' }
        ],
        nameOnCard: [
            { required: true, error: 'Account Title is Required' },
            { pattern: /^[a-zA-Z ]+$/, error: 'Incorrect Title' }
        ],
        cardNumber: [
            { required: true, error: 'Card Number is Required' },
            { pattern: /^(?:\d[ -]*?){13,19}$/, error: 'Incorrect Card Number' }
        ],
        expiry: [
            { required: true, error: 'Expiry Date is Required' },
            { pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, error: 'Date is Incorrect' }
        ],
        cvv: [
            { required: true, error: 'CVV is Required' },
            { pattern: /^\d{3,4}$/, error: 'CVV is Incorrect' }
        ]
    }

    function handleSubmit(e) {
        e.preventDefault()
        const err = {}
        const obj = Object.fromEntries(new FormData(e.target))
        console.log(Object.entries(obj))
        Object.entries(obj).forEach(([key, value]) => {
            rules[key]?.some(rule => {
                if (rule.required && !value.trim()) {
                    err[key] = rule.error
                    return true
                }
                if (rule.minLength && Number(value.trim()) < rule.minLength) {
                    err[key] = rule.error
                    return true
                }
                if (rule.maxLength && Number(value.trim()) > rule.minLength) {
                    err[key] = rule.error
                    return true
                }
                if (rule.pattern && !rule.pattern.test(value.trim())) {
                    err[key] = rule.error
                    return true
                }
            })
        })
        return Object.keys(err).length > 0 ? setError(err) : true
    }

    return <CheckoutContext.Provider value={{ error, setError, details, setDetails, handleSubmit }}>
        {children}
    </CheckoutContext.Provider>
}

export const useCheckout = () => useContext(CheckoutContext)