import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import { useEffect, useState } from 'react';
import { fetchCategories } from '../api/productApi';

export default function SelectAutoWidth({ setOptions }: any) {
    const [categories, setCategories] = useState(null)
    const [category, setCategory] = useState('');

    const handleChange = (e: SelectChangeEvent) => {
        e.stopPropagation()
        setOptions((prev: any) => {
            const newOptions = new URLSearchParams(prev)
            e.target.value === 'All'
                ? newOptions.delete('category')
                : newOptions.set('category', e.target.value)
            newOptions.set('page', '1')
            return newOptions
        })
        setCategory(e.target.value);
    }

    useEffect(() => {
        fetchCategories()
            .then(setCategories)
    }, [])

    return (
        <div>
            <FormControl sx={{ m: 1, minWidth: 80, width: 180 }}>
                <InputLabel id="demo-simple-select-autowidth-label">Categories</InputLabel>
                <Select
                    labelId="demo-simple-select-autowidth-label"
                    id="demo-simple-select-autowidth"
                    value={category}
                    onChange={handleChange}
                    autoWidth
                    label="Categories"
                    MenuProps={{
                        anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                        transformOrigin: { vertical: 'top', horizontal: 'left' },
                        slotProps: {
                            paper: {
                                sx: { maxHeight: 250, mt: 0.5 }
                            }
                        }
                    }}
                >
                    <MenuItem value="All">
                        <em>All</em>
                    </MenuItem>
                    {
                        categories && categories.map((category: any) => <MenuItem value={category}>{category}</MenuItem>)
                    }
                </Select>
            </FormControl>
        </div>
    );
}
