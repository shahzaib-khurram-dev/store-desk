import { ArrowDownward, ArrowUpward, DoDisturb } from '@mui/icons-material';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { useProducts } from '../hooks/useProducts';

const sortFields = ['price', 'rating', 'title'];

const labels = {
    price: 'Price',
    rating: 'Rating',
    title: 'Name',
};

export default function Filters() {
    const { setSearchParams, order, sortBy } = useProducts();
    const isActive = (field) => sortBy === field;

    const clearSort = () => {
        setSearchParams((prev: any) => {
            const next = new URLSearchParams(prev);
            next.delete('sortBy');
            next.delete('order');
            return next;
        });
    };

    const toggleSort = (field) => {
        const nextOrder = isActive(field) && order === 'asc' ? 'desc' : 'asc';
        setSearchParams((prev: any) => {
            const next = new URLSearchParams(prev);
            next.set('sortBy', field);
            next.set('order', nextOrder);
            return next;
        });
    };

    return (
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip
                icon={<DoDisturb />}
                label="Clear"
                variant={!sortBy ? 'filled' : 'outlined'}
                color={!sortBy ? 'primary' : 'default'}
                onClick={clearSort}
                clickable
                sx={{ borderRadius: 2.5, fontWeight: 600 }}
            />
            {sortFields.map((field) => {
                const active = isActive(field);
                const ascending = active && order === 'asc';
                return (
                    <Chip
                        key={field}
                        label={labels[field]}
                        icon={active ? (ascending ? <ArrowUpward /> : <ArrowDownward />) : undefined}
                        variant={active ? 'filled' : 'outlined'}
                        color={active ? 'primary' : 'default'}
                        onClick={() => toggleSort(field)}
                        clickable
                        sx={{ borderRadius: 2.5, fontWeight: 600, textTransform: 'capitalize' }}
                    />
                );
            })}
        </Box>
    );
}