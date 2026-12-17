import { useRef, useState, type ChangeEvent } from 'react'
import {
    Box, Button, Dialog, DialogActions, DialogContent, DialogTitle,
    FormControl, FormHelperText, Grid, IconButton, InputLabel, MenuItem, Pagination,
    Paper, Select, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography, Chip, Avatar,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { deleteProduct, updateProduct } from '../api/productApi'
import { handleAdd } from '../api/adminApi'
import { Cancel, SaveOutlined } from '@mui/icons-material'
import { useCurrency } from '../contexts/CurrencyContext'
import { useProducts } from '../hooks/useProducts'
import { useCategories } from '../hooks/useCategories'
import { useQueryClient } from '@tanstack/react-query'
import { useToastStore } from '../store/toastStore'

export default function AdminProducts() {
    const { data, page, search, category, setSearchParams } = useProducts()
    const { data: categories = [] } = useCategories()
    const queryClient = useQueryClient()
    const [deleteId, setDeleteId] = useState(null)
    const [input, setInput] = useState(search)
    const [addOpen, setAddOpen] = useState(null)
    const [errors, setErrors] = useState(null)
    const [editingId, setEditingId] = useState(null)
    const [editedData, setEditedData] = useState({})
    const handleChange = (e: ChangeEvent, key: string) => setEditedData(prev => ({ ...prev, [key]: e.target.value }))
    const { formatCur } = useCurrency()
    const showToast = useToastStore(s => s.showToast)

    const setFilter = (updates) => {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev)
            for (const [k, v] of Object.entries(updates)) {
                if (!v) next.delete(k)
                else next.set(k, v)
            }
            if (!('page' in updates)) next.set('page', '1')
            return next
        })
    }

    const timer = useRef(null)

    function debounceSearch(val: string, delay: number) {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => {
            setFilter({ search: val })
        }, delay)
    }

    async function handleDelete() {
        if (deleteId === null) return

        const id = Number(deleteId)
        const deletedProduct = data?.products?.find((p) => p.id === id)
        if (!deletedProduct) return

        let undone = false
        setDeleteId(null)

        queryClient.setQueriesData({ queryKey: ['products'] }, (old) => {
            return {
                ...old,
                total: old.total - 1,
                products: old.products.filter(p => p.id !== id),
            }
        })

        const restore = () => {
            queryClient.setQueriesData({ queryKey: ['products'] }, (old) => {
                return {
                    ...old,
                    total: old.total + 1,
                    products: [deletedProduct, ...old.products],
                }
            })
        }

        showToast(`"${deletedProduct.title}" deleted`, 'info', {
            duration: 10000,
            actionLabel: 'UNDO',
            onAction: () => {
                undone = true
                restore()
                showToast('Product restored', 'success')
            },
        })

        setTimeout(async () => {
            if (undone) return
            try {
                const res = await deleteProduct(id)
                if (res.isDeleted) {
                    queryClient.invalidateQueries({ queryKey: ['products'] })
                }
            } catch {
                restore()
                showToast("Couldn't delete product", 'error')
            }
        }, 10000)
    }

    async function handleSave(e, id) {
        setErrors(null)
        try {
            const res = await updateProduct(id, editedData)
            if (res.id) {
                queryClient.invalidateQueries({ queryKey: ['products'] })
                setEditingId(null)
            } else {
                setErrors(res)
            }
        } catch (err) {
            console.dir(err)
        }
    }

    const hideOnMobile = { display: { xs: 'none', md: 'table-cell' } }
    const hideOnTablet = { display: { xs: 'none', sm: 'table-cell' } }

    return (
        <Paper sx={{ maxWidth: 1100, mx: 'auto', mt: { xs: 2, md: 4 }, p: { xs: 2, sm: 3, md: 4 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                <Box>
                    <Typography variant="h5">Manage Products</Typography>
                    <Typography variant="body2" color="text.secondary">{data?.total || 0} products total</Typography>
                </Box>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)} sx={{ flexShrink: 0 }}>Add Product</Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, my: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
                <TextField
                    label="Search products"
                    size="small"
                    fullWidth
                    value={input}
                    onChange={(e) => {
                        setInput(e.target.value)
                        debounceSearch(e.target.value, 300)
                    }}
                />
                <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
                    <InputLabel>Category</InputLabel>
                    <Select
                        label="Category"
                        value={category}
                        onChange={(e) => setFilter({ category: e.target.value })}
                    >
                        <MenuItem value="">All</MenuItem>
                        {categories.map(c => <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>)}
                    </Select>
                </FormControl>
            </Box>

            <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                <Table sx={{ minWidth: 720 }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell>Product</TableCell>
                            <TableCell sx={hideOnMobile}>Price</TableCell>
                            <TableCell sx={hideOnTablet}>Stock</TableCell>
                            <TableCell sx={hideOnMobile}>Brand</TableCell>
                            <TableCell sx={hideOnMobile}>Category</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody onClick={e => {
                        e.stopPropagation()
                        const clicked = e.target.closest('[data-action]')
                        if (clicked?.dataset?.action === 'edit') {
                            setEditingId(Number(clicked.dataset.id))
                            const item = data?.products?.find(p => p.id == clicked?.dataset?.id)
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
                        {data?.products?.map((p) => {
                            const isEditing = p.id === editingId
                            return (
                                <TableRow key={p.id} hover selected={isEditing} sx={{ '&:last-child td': { borderBottom: 0 } }}>
                                    <TableCell sx={{ minWidth: 240 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <Avatar variant="rounded" src={p.thumbnail} alt={p.title} sx={{ width: 48, height: 48, flexShrink: 0 }} />
                                            <Box sx={{ minWidth: 0 }}>
                                                {isEditing ? <TextField onChange={e => handleChange(e, 'title')} value={editedData?.title} variant='standard' size='small' fullWidth error={errors?.title && true} helperText={errors?.title} /> : <Typography variant="subtitle2" sx={{ fontWeight: 650 }} noWrap>{p.title}</Typography>}
                                                <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'block', md: 'none' } }}>
                                                    {formatCur(p.price)} • {p.stock} in stock • {p.category}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell sx={hideOnMobile}>
                                        {isEditing ? <TextField type='tel' onChange={e => handleChange(e, 'price')} value={editedData?.price} variant='standard' size='small' error={errors?.price && true} helperText={errors?.price} sx={{ width: 100 }} /> : <Typography sx={{ fontWeight: 650 }}>{formatCur(p.price)}</Typography>}
                                    </TableCell>
                                    <TableCell sx={hideOnTablet}>
                                        {isEditing ? <TextField type='tel' onChange={e => handleChange(e, 'stock')} value={editedData?.stock} variant='standard' size='small' error={errors?.stock && true} helperText={errors?.stock} sx={{ width: 80 }} /> : <Chip label={p.stock <= 10 ? `Low • ${p.stock}` : p.stock} size="small" color={p.stock <= 10 ? 'warning' : 'success'} variant="outlined" sx={{ fontWeight: 700 }} />}
                                    </TableCell>
                                    <TableCell sx={hideOnMobile}>
                                        {isEditing ? <TextField onChange={e => handleChange(e, 'brand')} value={editedData?.brand} variant='standard' size='small' error={errors?.brand && true} helperText={errors?.brand} sx={{ width: 110 }} /> : p.brand}
                                    </TableCell>
                                    <TableCell sx={hideOnMobile}>
                                        {isEditing
                                            ? <Select
                                                value={editedData?.category ?? ''}
                                                onChange={e => handleChange(e, 'category')}
                                                size="small"
                                                sx={{ minWidth: 130 }}
                                            >
                                                <MenuItem value="">All</MenuItem>
                                                {categories.map((c) => (
                                                    <MenuItem key={c} value={c}>{c}</MenuItem>
                                                ))}
                                            </Select>
                                            : <Chip label={p.category} size="small" variant="outlined" sx={{ textTransform: 'capitalize' }} />}
                                    </TableCell>
                                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                                        <IconButton data-action="edit" color="success" data-id={p.id} size="small">
                                            {isEditing ? <SaveOutlined onClick={e => handleSave(e, p.id)} /> : <EditIcon />}
                                        </IconButton>
                                        {isEditing
                                            ? <IconButton data-action="save" data-id={p.id} size="small" onClick={(e => setEditingId(null))}>
                                                <Cancel />
                                            </IconButton>
                                            : <IconButton data-action="delete" color="error" data-id={p.id} size="small">
                                                <DeleteIcon />
                                            </IconButton>
                                        }
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {!data?.products?.length && (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Typography color="text.secondary">No products found. Try a different search or category.</Typography>
                </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                    count={Math.ceil((data?.total || 0) / 12) || 1}
                    page={page}
                    onChange={(_, v) => setFilter({ page: String(v) })}
                    color="primary"
                    shape="rounded"
                    siblingCount={0}
                    boundaryCount={1}
                />
            </Box>

            <Dialog open={deleteId != null} onClose={() => setDeleteId(null)} fullWidth maxWidth="xs">
                <DialogTitle>Delete this product?</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary">
                        This product will be removed. You will have 10 seconds to undo.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2.5 }}>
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
                        queryClient.invalidateQueries({ queryKey: ['products'] })
                        e.target.reset()
                        setAddOpen(false)
                    })
                }} noValidate>
                    <DialogContent>
                        <Grid container spacing={2} sx={{ pt: 0.5 }}>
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
                    <DialogActions sx={{ px: 3, pb: 2.5 }}>
                        <Button onClick={() => setAddOpen(false)}>Cancel</Button>
                        <Button color="success" variant="contained" type="submit">Add Product</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Paper >
    )
}