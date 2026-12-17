import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import { useEffect, useMemo, useState } from 'react';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';

const ALL = 'All';

export default function CategorySelect() {
  const [category, setCategory] = useState(ALL);
  const { data: categories = [] } = useCategories();
  const { setSearchParams } = useProducts();

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get('category');
    setCategory(fromUrl || ALL);
  }, []);

  const options = useMemo(
    () => categories.filter(Boolean).map(String),
    [categories]
  );

  const handleChange = (e: SelectChangeEvent) => {
    const value = e.target.value;
    setCategory(value);
    setSearchParams((prev: any) => {
      const next = new URLSearchParams(prev);
      if (value === ALL) next.delete('category');
      else next.set('category', value);
      next.set('page', '1');
      return next;
    });
  };

  return (
    <FormControl
      size="small"
      sx={{
        minWidth: 190,
        '& .MuiOutlinedInput-root': {
          borderRadius: 2.5,
          bgcolor: 'background.paper',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
        },
      }}
    >
      <InputLabel id="category-select-label">Categories</InputLabel>
      <Select
        labelId="category-select-label"
        id="category-select"
        value={category}
        onChange={handleChange}
        label="Categories"
        MenuProps={{
          PaperProps: {
            sx: {
              mt: 1,
              maxHeight: 280,
              borderRadius: 2.5,
              boxShadow: 4,
            },
          },
        }}
      >
        <MenuItem value={ALL}>
          <em>All Categories</em>
        </MenuItem>
        {options.map((name) => (
          <MenuItem key={name} value={name} sx={{ textTransform: 'capitalize' }}>
            {name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}