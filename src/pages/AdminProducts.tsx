import { useEffect, useState } from 'react'
import {
    Box, Button, Dialog, DialogActions, DialogTitle,
    FormControl, IconButton, InputLabel, MenuItem, Pagination,
    Paper, Select, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { fetchProducts, fetchCategories, deleteProduct } from '../api/productApi'

export default function AdminProducts() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [deleteId, setDeleteId] = useState(null)

    useEffect(() => {
        const controller = new AbortController()
        const params = new URLSearchParams({
            page: String(page),
            ...(search ? { search } : {}),
            ...(category ? { category } : {}),
        })

        fetchProducts(params, controller.signal)
            .then((data) => {
                setProducts(data.products)
                setTotal(data.total)
            })
            .catch((err) => {
                if (err.name !== 'AbortError') console.error(err)
            })
        return () => controller.abort()
    }, [page, search, category])

    useEffect(() => {
        fetchCategories().then(setCategories)
    }, [])

    async function handleDelete() {
        if (deleteId == null) return
        let res = await deleteProduct(deleteId)
        res.status !== 401 && setProducts((prev) => prev.filter((p) => p.id !== deleteId))
        setDeleteId(null)
    }

    return (
        <Paper sx={{ maxWidth: 1100, mx: 'auto', mt: 4, p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Manage Products</Typography>
                <Button variant="contained" startIcon={<AddIcon />}>Add Product</Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    label="Search products"
                    size="small"
                    fullWidth
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                />
                <FormControl size="small" sx={{ minWidth: 180 }}>
                    <InputLabel>Category</InputLabel>
                    <Select
                        label="Category"
                        value={category}
                        onChange={(e) => { setCategory(e.target.value); setPage(1) }}
                    >
                        <MenuItem value="">All</MenuItem>
                        {categories.map((c) => (
                            <MenuItem key={c} value={c}>{c}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>Image</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Stock</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Brand</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((p) => (
                            <TableRow key={p.id}>
                                <TableCell>
                                    <Box component="img" src={p.thumbnail} alt={p.title} sx={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 1 }} />
                                </TableCell>
                                <TableCell>{p.title}</TableCell>
                                <TableCell>${p.price.toLocaleString()}</TableCell>
                                <TableCell>{p.stock}</TableCell>
                                <TableCell>{p.brand}</TableCell>
                                <TableCell>{p.category}</TableCell>
                                <TableCell align="right">
                                    <IconButton><EditIcon /></IconButton>
                                    <IconButton color="error" onClick={() => setDeleteId(p.id)}><DeleteIcon /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                    count={Math.ceil(total / 12)}
                    page={page}
                    onChange={(_, v) => setPage(v)}
                />
            </Box>

            <Dialog open={deleteId != null} onClose={() => setDeleteId(null)}>
                <DialogTitle>Delete this product?</DialogTitle>
                <DialogActions>
                    <Button onClick={() => setDeleteId(null)}>Cancel</Button>
                    <Button color="error" variant="contained" onClick={handleDelete}>Delete</Button>
                </DialogActions>
            </Dialog>
        </Paper>
    )
}