import Chip from "@mui/material/Chip"
import Box from "@mui/material/Box"
import { ArrowUpward, ArrowDownward, DoDisturb } from "@mui/icons-material"

export default function Filters({ setOptions, options }: any) {
    const order = options.get('order') ?? 'asc'
    const filter = options.get('sortBy') ?? ''

    function handleChange(_: any, sortBy: string, order: string) {
        setOptions((prev: any) => {
            const newOptions = new URLSearchParams(prev)
            newOptions.set('sortBy', sortBy)
            newOptions.set('order', order)
            return newOptions
        })
    }

    const chips = ['price', 'rating', 'title']

    return <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
        <Chip icon={<DoDisturb />} color={filter === '' ? 'primary' : 'default'} onClick={() => {
            setOptions((prev: any) => {
                const newOptions = new URLSearchParams(prev)
                newOptions.delete('sortBy')
                newOptions.delete('order')
                return newOptions
            })
        }} />
        {
            chips.map((chip: any) => {
                return <Chip label={chip}
                    key={chip}
                    icon={order === 'asc' && filter === chip ? <ArrowUpward /> : <ArrowDownward />}
                    color={filter === chip ? 'primary' : 'default'}
                    onClick={_ => handleChange(_, chip, order === 'asc' && filter === chip ? 'desc' : 'asc')}
                    clickable
                />
            })
        }
    </Box>
}