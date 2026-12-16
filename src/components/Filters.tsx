import Chip from "@mui/material/Chip"
import Box from "@mui/material/Box"
import { ArrowUpward, ArrowDownward, DoDisturb } from "@mui/icons-material"
import { useProducts } from "../hooks/useProducts"

export default function Filters() {
    const { setSearchParams, order, sortBy } = useProducts()

    function handleChange(_: any, filter: string, orderBy: string) {
        setSearchParams((prev: any) => {
            const newOptions = new URLSearchParams(prev)
            newOptions.set('sortBy', filter)
            newOptions.set('order', orderBy)
            return newOptions
        })
    }

    const chips = ['price', 'rating', 'title']

    return <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
        <Chip icon={<DoDisturb />} color={sortBy === '' ? 'primary' : 'default'} onClick={e => setSearchParams((prev: any) => {
            const newOptions = new URLSearchParams(prev)
            newOptions.delete('sortBy')
            newOptions.delete('order')
            return newOptions
        })} />
        {
            chips.map((chip: any) => {
                return <Chip label={chip}
                    key={chip}
                    icon={order === 'asc' && sortBy === chip ? <ArrowUpward /> : <ArrowDownward />}
                    color={sortBy === chip ? 'primary' : 'default'}
                    onClick={_ => handleChange(_, chip, order === 'asc' && sortBy === chip ? 'desc' : 'asc')}
                    clickable
                />
            })
        }
    </Box>
}