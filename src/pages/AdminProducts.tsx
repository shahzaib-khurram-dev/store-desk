import { useEffect, useState, type ChangeEvent } from 'react'
import {
    Box, Button, Dialog, DialogActions, DialogContent, DialogTitle,
    FormControl, Grid, IconButton, InputLabel, MenuItem, Pagination,
    Paper, Select, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { fetchProducts, fetchCategories, deleteProduct, updateProduct } from '../api/productApi'
import { handleAdd } from '../api/adminApi'
import { Cancel, Description, SaveOutlined } from '@mui/icons-material'
import { useCurrency } from '../contexts/CurrencyContext'

export default function AdminProducts() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [deleteId, setDeleteId] = useState(null)
    const [addOpen, setAddOpen] = useState(null)
    const [errors, setErrors] = useState(null)
    const [editingId, setEditingId] = useState(null)
    const [editedData, setEditedData] = useState({})
    const handleChange = (e: ChangeEvent, key: string) => setEditedData(prev => ({ ...prev, [key]: e.target.value }))
    const { formatCur } = useCurrency()

    useEffect(() => {
        const controller = new AbortController()
        const params = new URLSearchParams({
            page: String(page),
            ...(search ? { search } : {}),
            ...(category ? { category } : {}),
        })

        fetchProducts(params, controller.signal)
            .then((data) => {
                setProducts(data?.products)
                setTotal(data?.total)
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
        const res = await deleteProduct(deleteId)
        console.log(res)
        res.isDeleted && setProducts((prev) => prev.filter((p) => p.id != deleteId))
        setDeleteId(null)
    }

    async function handleSave(e, id) {
        let res
        setErrors(null)
        try {
            res = await updateProduct(id, editedData)
            console.log(res)
            if (res.id) {
                setProducts(prev => prev.map(p => p.id === res.id ? res : p))
                setEditingId(null)
            } else {
                setErrors(res)
            }
        } catch (err) {
            console.dir(err)
        }
    }

    return (
        <Paper sx={{ maxWidth: 1100, mx: 'auto', mt: 4, p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Manage Products</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)}>Add Product</Button>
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
                        {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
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
                    <TableBody onClick={e => {
                        e.stopPropagation()
                        const clicked = e.target.closest('[data-action]')
                        if (clicked?.dataset?.action === 'edit') {
                            setEditingId(Number(clicked.dataset.id))
                            const item = products.find(p => p.id == clicked?.dataset?.id)
                            setEditedData({
                                title: item.title,
                                category: item.category,
                                brand: item.brand,
                                price: item.price,
                                stock: item.stock,
                                description: item.description
                            })
                            setErrors(null)
                        }
                        if (clicked?.dataset?.action === 'delete')
                            setDeleteId(clicked.dataset.id)
                    }}>
                        {products.map((p) => (
                            <TableRow key={p.id}>
                                <TableCell>
                                    <Box component="img" src={p.thumbnail} alt={p.title} sx={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 1 }} />
                                </TableCell>
                                <TableCell>
                                    {p.id === editingId ? <TextField onChange={e => handleChange(e, 'title')} value={editedData?.title} variant='standard' size='small' fullWidth error={errors?.title && true} helperText={errors?.title} /> : p.title}
                                </TableCell>
                                <TableCell>
                                    {p.id === editingId ? <TextField type='tel' onChange={e => handleChange(e, 'price')} value={editedData?.price} variant='standard' size='small' error={errors?.price && true} helperText={errors?.price} /> : formatCur(p.price)}
                                </TableCell>
                                <TableCell>
                                    {p.id === editingId ? <TextField type='tel' onChange={e => handleChange(e, 'stock')} value={editedData?.stock} variant='standard' size='small' error={errors?.stock && true} helperText={errors?.stock} /> : p.stock}
                                </TableCell>
                                <TableCell>
                                    {p.id === editingId ? <TextField onChange={e => handleChange(e, 'brand')} value={editedData?.brand} variant='standard' size='small' error={errors?.brand && true} helperText={errors?.brand} /> : p.brand}
                                </TableCell>
                                <TableCell>
                                    {p.id === editingId
                                        ? <Select
                                            label="Category"
                                            value={category}
                                            error={errors?.category && true}
                                            helperText={errors?.category}
                                            onChange={e => handleChange(e, 'category')}
                                        >
                                            <MenuItem value="">All</MenuItem>
                                            {categories.map((c) => (
                                                <MenuItem key={c} value={c}>{c}</MenuItem>
                                            ))}
                                        </Select>
                                        : editedData.category}
                                </TableCell>
                                <TableCell align="right">
                                    <IconButton data-action="edit" color="success" data-id={p.id}>
                                        {p.id === editingId ? <SaveOutlined onClick={e => handleSave(e, p.id)} /> : <EditIcon />}
                                    </IconButton>
                                    {p.id === editingId
                                        ? <IconButton data-action="save" data-id={p.id} onClick={(e => setEditingId(null))}>
                                            <Cancel />
                                        </IconButton>
                                        : <IconButton data-action="delete" color="error" data-id={p.id}>
                                            <DeleteIcon />
                                        </IconButton>
                                    }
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

            <Dialog open={addOpen} onClose={() => setAddOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add new product</DialogTitle>
                <form onSubmit={e => {
                    setErrors(null)
                    handleAdd(e).then(res => {
                        if (res && Object.keys(res)?.length) return setErrors(res)
                        e.target.reset()
                        setAddOpen(false)
                    })
                }} noValidate>
                    <DialogContent>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12 }}>
                                <TextField fullWidth required name="title" label="Title"
                                    error={errors?.title} helperText={errors?.title} />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField fullWidth required name="description" label="Description" multiline rows={2}
                                    error={errors?.description} helperText={errors?.description} />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <FormControl fullWidth required error={errors?.category}>
                                    <InputLabel>Category</InputLabel>
                                    <Select name="category" label="Category" defaultValue="">
                                        {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                                    </Select>
                                    {errors?.category && <FormHelperText>{errors?.category}</FormHelperText>}
                                </FormControl>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField fullWidth required name="price" type="number" label="Price"
                                    error={!!errors?.price} helperText={errors?.price} />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField fullWidth required name="stock" type="number" label="Stock"
                                    error={errors?.stock} helperText={errors?.stock} />
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setAddOpen(false)}>Cancel</Button>
                        <Button color="success" variant="contained" type="submit">Add</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Paper >
    )
}